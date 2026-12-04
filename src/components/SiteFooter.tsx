import React from 'react';
import { SITE_CONFIG } from '../config/siteConfig';

export const SiteFooter: React.FC = () => {
  return (
    <footer className="no-print border-t border-[#dcd4c3] bg-[#f7f4ec]/90 px-4 py-4 text-center text-[11px] text-[#4e5b6e]">
      <div className="mx-auto max-w-[1440px] space-y-1">
        <p className="font-bold text-[#1a2332]">{SITE_CONFIG.copyrightText}</p>
        <p className="font-mono text-[11px] text-[#334155]">
          {SITE_CONFIG.developerCredit} ｜ 系統版本：{SITE_CONFIG.appVersion}
        </p>
        <p className="text-[10px] text-[#7b8696]">
          本網站所含個案均為去識別化教學合成病例，互動視覺曲線為輔助臨床推理之教學模擬模型；實際評估與處方仍須依臨床專業與生命徵象為準。
        </p>
      </div>
    </footer>
  );
};
