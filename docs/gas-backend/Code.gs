/**
 * PT Motor Control Lab & PT-3D-MAT 統一課前／選修回饋收集後端 (Google Apps Script)
 *
 * 使用方式（僅需設定 1 次，每梯次永久沿用同一份試算表）：
 * 1. 請修改下方 TEACHER_READ_KEY 為您自訂的教師讀取金鑰（不要把這把金鑰放進公開 GitHub 程式碼）。
 * 2. 若希望有人送出時收到 Email 通知，請填入 NOTIFY_EMAIL；不需通知請維持空字串 ''。
 * 3. 點右上角「部署 → 新增部署作業 → 網頁應用程式」：
 *    - 執行身分：我（您的 Google 帳號）
 *    - 誰可以存取：所有人
 * 4. 複製部署完成後的「網頁應用程式網址 (.../exec)」，填入前端 src/config/siteConfig.ts 的 gasEndpointUrl。
 */

var TEACHER_READ_KEY = '請改成您自訂的教師讀取金鑰';
var NOTIFY_EMAIL = '';

var SHEET_MAIN = 'PreClass_Main';
var SHEET_MAT3D = 'Elective_PT3DMAT';
var SHEET_PROGRESS = 'Progress_Sync';
var TZ = 'Asia/Taipei';

var HEADERS_MAIN = [
  '時間戳記',
  '代號',
  '身分',
  '全站完成度',
  '系統錯題盲區',
  '課前提問 Q1',
  '臨床困惑 Q2',
];

var HEADERS_MAT3D = [
  '時間戳記',
  '代號',
  '身分',
  '練習任務',
  '3D 異常建構觀察',
  'AI 盲點批判與臨床心得',
  '選修延伸提問',
];

var HEADERS_PROGRESS = [
  '最後更新時間',
  '代號',
  '身分',
  'PIN碼雜湊',
  '完成度摘要',
  '進度JSON',
];

function hashStudentPin_(code, pin) {
  var digest = Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256,
    'PTLAB_PIN_V1:' + code + ':' + pin
  );
  var out = '';
  for (var i = 0; i < digest.length; i++) {
    var v = digest[i];
    if (v < 0) v += 256;
    var h = v.toString(16);
    if (h.length === 1) h = '0' + h;
    out += h;
  }
  return out;
}

function findRowByCode_(sheet, code) {
  var lastRow = sheet.getLastRow();
  if (lastRow < 2) return -1;
  var codes = sheet.getRange(2, 2, lastRow - 1, 1).getValues();
  for (var i = 0; i < codes.length; i++) {
    if (String(codes[i][0] || '').trim().toUpperCase() === code) {
      return i + 2;
    }
  }
  return -1;
}

function jsonResponse_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function getOrCreateSheet_(ss, name, headers) {
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.appendRow(headers);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
  } else if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
  }
  return sheet;
}

function sanitizeText_(val, maxLen) {
  var s = String(val === null || val === undefined ? '' : val)
    .replace(/[\r\n\t]+/g, ' ')
    .trim();
  return maxLen && s.length > maxLen ? s.slice(0, maxLen) : s;
}

function formatDateOnly_(cellValue) {
  if (cellValue instanceof Date) {
    return Utilities.formatDate(cellValue, TZ, 'yyyy-MM-dd');
  }
  var s = String(cellValue || '').trim();
  var m = s.match(/^(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})/);
  if (m) {
    return (
      m[1] +
      '-' +
      ('0' + m[2]).slice(-2) +
      '-' +
      ('0' + m[3]).slice(-2)
    );
  }
  return '';
}

function formatDateTime_(cellValue) {
  if (cellValue instanceof Date) {
    return Utilities.formatDate(cellValue, TZ, 'yyyy-MM-dd HH:mm:ss');
  }
  return String(cellValue || '').trim();
}

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse_({ ok: false, error: 'Empty request body' });
    }

    var payload = JSON.parse(e.postData.contents);
    var target = payload.target === 'mat3d' ? 'mat3d' : 'preclass';
    var code = sanitizeText_(payload.code, 20).toUpperCase();

    // 強制去識別化檢核：只接受 KPT+3碼 或 PGY+2碼，嚴禁中文字元
    var hasChinese = /[\u4e00-\u9fff]/.test(code);
    if (hasChinese || !/^(KPT\d{3}|PGY\d{2})$/.test(code)) {
      return jsonResponse_({
        ok: false,
        error: '去識別化代號格式錯誤，請使用 KPT*** 或 PGY**（嚴禁輸入中文姓名）。',
      });
    }

    var role = code.indexOf('PGY') === 0 ? 'PGY' : 'KPT';
    var timestamp = Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm:ss');
    var ss = SpreadsheetApp.getActiveSpreadsheet();

    // 跨裝置學習進度雲端同步（progress_save / progress_load）
    if (payload.target === 'progress_save' || payload.target === 'progress_load') {
      var pin = sanitizeText_(payload.pin, 10);
      if (!/^\d{4}$/.test(pin)) {
        return jsonResponse_({
          ok: false,
          error: '請輸入 4 碼數字個人 PIN 碼（例：2580）。',
        });
      }

      var pinHash = hashStudentPin_(code, pin);
      var sheetProg = getOrCreateSheet_(ss, SHEET_PROGRESS, HEADERS_PROGRESS);

      if (payload.target === 'progress_load') {
        var foundRow = findRowByCode_(sheetProg, code);
        if (foundRow < 0) {
          return jsonResponse_({
            ok: true,
            target: 'progress_load',
            found: false,
            code: code,
          });
        }
        var rowVals = sheetProg.getRange(foundRow, 1, 1, 6).getValues()[0];
        var savedHash = String(rowVals[3] || '').trim();
        if (!savedHash || savedHash !== pinHash) {
          return jsonResponse_({
            ok: false,
            error: 'PIN 碼不符：此代號已由原使用者設定 4 碼個人 PIN 保護。',
          });
        }
        return jsonResponse_({
          ok: true,
          target: 'progress_load',
          found: true,
          code: code,
          timestamp: formatDateTime_(rowVals[0]),
          summary: String(rowVals[4] || ''),
          stateJson: String(rowVals[5] || ''),
        });
      }

      // progress_save（加 LockService 避免多人同時寫入撞號或錯列）
      var stateJson = String(payload.stateJson || '').trim();
      if (!stateJson || stateJson.length > 45000) {
        return jsonResponse_({
          ok: false,
          error: '進度資料異常或超過單欄容量上限。',
        });
      }
      try {
        JSON.parse(stateJson);
      } catch (_jsonErr) {
        return jsonResponse_({ ok: false, error: '進度 JSON 格式無效。' });
      }
      var summary = sanitizeText_(payload.summary, 240) || '-';

      var lock = LockService.getScriptLock();
      lock.waitLock(10000);
      try {
        var existingRow = findRowByCode_(sheetProg, code);
        if (existingRow >= 2) {
          var existingHash = String(
            sheetProg.getRange(existingRow, 4).getValue() || ''
          ).trim();
          if (existingHash && existingHash !== pinHash) {
            return jsonResponse_({
              ok: false,
              error:
                'PIN 碼不符：此代號已由原使用者設定 4 碼 PIN 保護。若忘記 PIN 請聯繫老師清除該列重設。',
            });
          }
          sheetProg
            .getRange(existingRow, 1, 1, 6)
            .setValues([[timestamp, code, role, pinHash, summary, stateJson]]);
        } else {
          sheetProg.appendRow([timestamp, code, role, pinHash, summary, stateJson]);
        }
      } finally {
        lock.releaseLock();
      }

      return jsonResponse_({
        ok: true,
        target: 'progress_save',
        code: code,
        timestamp: timestamp,
        summary: summary,
      });
    }

    if (target === 'mat3d') {
      var sheet3d = getOrCreateSheet_(ss, SHEET_MAT3D, HEADERS_MAT3D);
      var task = sanitizeText_(payload.task, 200) || '未指定任務';
      var obs = sanitizeText_(payload.observation, 1200) || '無';
      var critique = sanitizeText_(payload.aiCritique, 1500) || '無';
      var extQ = sanitizeText_(payload.question, 1000) || '無';

      sheet3d.appendRow([timestamp, code, role, task, obs, critique, extQ]);

      if (NOTIFY_EMAIL) {
        try {
          MailApp.sendEmail({
            to: NOTIFY_EMAIL,
            subject: '[PT-3D-MAT 選修回饋] ' + code + ' (' + task + ')',
            body:
              '時間：' + timestamp + '\n' +
              '代號：' + code + ' (' + role + ')\n' +
              '練習任務：' + task + '\n' +
              '3D 異常建構觀察：' + obs + '\n' +
              'AI 盲點批判與心得：' + critique + '\n' +
              '選修延伸提問：' + extQ,
          });
        } catch (_mailErr) {}
      }

      return jsonResponse_({
        ok: true,
        target: 'mat3d',
        code: code,
        timestamp: timestamp,
      });
    }

    var sheetMain = getOrCreateSheet_(ss, SHEET_MAIN, HEADERS_MAIN);
    var progress = sanitizeText_(payload.progress, 240) || '-';
    var weak = sanitizeText_(payload.weakConcepts, 800) || '無明顯盲區';
    var q1 = sanitizeText_(payload.q1, 1500);
    var q2 = sanitizeText_(payload.q2, 1500) || '無';

    if (!q1) {
      return jsonResponse_({ ok: false, error: '課前提問 Q1 為必填欄位。' });
    }

    sheetMain.appendRow([timestamp, code, role, progress, weak, q1, q2]);

    if (NOTIFY_EMAIL) {
      try {
        MailApp.sendEmail({
          to: NOTIFY_EMAIL,
          subject: '[PT Motor Control Lab 課前提問] ' + code + ' (' + role + ')',
          body:
            '時間：' + timestamp + '\n' +
            '代號：' + code + ' (' + role + ')\n' +
            '完成度：' + progress + '\n' +
            '系統錯題盲區：' + weak + '\n' +
            '課前提問 Q1：' + q1 + '\n' +
            '臨床困惑 Q2：' + q2,
        });
      } catch (_mailErr) {}
    }

    return jsonResponse_({
      ok: true,
      target: 'preclass',
      code: code,
      timestamp: timestamp,
    });
  } catch (err) {
    return jsonResponse_({ ok: false, error: String(err) });
  }
}

function doGet(e) {
  try {
    var params = (e && e.parameter) || {};
    var action = params.action || 'ping';

    if (action === 'ping') {
      return jsonResponse_({
        ok: true,
        service: 'pt-motor-control-lab-gas',
        tabs: [SHEET_MAIN, SHEET_MAT3D, SHEET_PROGRESS],
        capabilities: ['preclass', 'mat3d', 'progress_sync'],
      });
    }

    if (action === 'fetch') {
      var key = String(params.key || '').trim();
      if (
        !key ||
        TEACHER_READ_KEY === '請改成您自訂的教師讀取金鑰' ||
        key !== TEACHER_READ_KEY
      ) {
        return jsonResponse_({
          ok: false,
          error: '教師讀取金鑰驗證失敗，請確認 Code.gs 與教師工具的金鑰一致。',
        });
      }

      var target = params.target === 'mat3d' ? 'mat3d' : 'preclass';
      var since = String(params.since || '').trim();
      var until = String(params.until || '').trim();

      var ss = SpreadsheetApp.getActiveSpreadsheet();
      var sheetName = target === 'mat3d' ? SHEET_MAT3D : SHEET_MAIN;
      var headers = target === 'mat3d' ? HEADERS_MAT3D : HEADERS_MAIN;
      var sheet = getOrCreateSheet_(ss, sheetName, headers);

      var values = sheet.getDataRange().getValues();
      var rows = [];

      for (var i = 1; i < values.length; i++) {
        var r = values[i];
        var dateOnly = formatDateOnly_(r[0]);
        if (since && dateOnly && dateOnly < since) continue;
        if (until && dateOnly && dateOnly > until) continue;

        if (target === 'mat3d') {
          rows.push({
            timestamp: formatDateTime_(r[0]),
            code: String(r[1] || '').trim().toUpperCase(),
            role: String(r[2] || '').trim().toUpperCase() === 'PGY' ? 'PGY' : 'KPT',
            task: String(r[3] || '').trim(),
            observation: String(r[4] || '').trim(),
            aiCritique: String(r[5] || '').trim(),
            question: String(r[6] || '').trim(),
          });
        } else {
          rows.push({
            timestamp: formatDateTime_(r[0]),
            code: String(r[1] || '').trim().toUpperCase(),
            role: String(r[2] || '').trim().toUpperCase() === 'PGY' ? 'PGY' : 'KPT',
            progress: String(r[3] || '').trim(),
            weakConcepts: String(r[4] || '').trim(),
            q1: String(r[5] || '').trim(),
            q2: String(r[6] || '').trim(),
          });
        }
      }

      return jsonResponse_({
        ok: true,
        target: target,
        count: rows.length,
        rows: rows,
      });
    }

    return jsonResponse_({ ok: false, error: 'Unsupported action' });
  } catch (err) {
    return jsonResponse_({ ok: false, error: String(err) });
  }
}
