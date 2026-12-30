const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const path = require('path');

const docs = [
  { html: 'dps_recovery_strategy_2026.html',      pdf: 'dps_recovery_strategy_2026.pdf' },
  { html: 'dps_competitive_moat.html',             pdf: 'dps_competitive_moat.pdf' },
  { html: 'dps_studio_network_build_guide.html',   pdf: 'dps_studio_network_build_guide.pdf' },
  { html: 'dps_summer_meta_ads_2026.html',           pdf: 'dps_summer_meta_ads_2026.pdf' },
  { html: 'dps_october_market_share_strategy.html',  pdf: 'dps_october_market_share_strategy.pdf' },
  { html: 'dps_future_trends_rd_report_2026.html',  pdf: 'dps_future_trends_rd_report_2026.pdf' },
  { html: 'dps_spatial_audio_implementation.html', pdf: 'dps_spatial_audio_implementation.pdf' },
  { html: 'dps_video_studio_upgrade.html',         pdf: 'dps_video_studio_upgrade.pdf' },
  { html: 'dps_production_pipeline.html',          pdf: 'dps_production_pipeline.pdf' },
  { html: 'dps_contingency_20k_strategy.html',    pdf: 'dps_contingency_20k_strategy.pdf' },
  { html: 'dps_industry_expansion_playbook.html', pdf: 'dps_industry_expansion_playbook.pdf' },
  { html: 'dps_youtube_bali_strategy.html',      pdf: 'dps_youtube_bali_strategy.pdf' },
  { html: 'dps_marinaimmo_pipeline_setup.html',  pdf: 'dps_marinaimmo_pipeline_setup.pdf' },
  { html: 'marinaimmo_meta_ads_october_2026.html', pdf: 'marinaimmo_meta_ads_october_2026.pdf' },
  { html: 'dps_meta_ads_october_2026.html',        pdf: 'dps_meta_ads_october_2026.pdf' },
  { html: 'dps_gitex_ad_scripts.html',             pdf: 'dps_gitex_ad_scripts.pdf' },
  { html: 'dps_meta_ad_carousel_hire_vs_dps.html', pdf: 'dps_meta_ad_carousel_hire_vs_dps.pdf' },
  { html: 'dps_volume_campaign_nov2026.html',      pdf: 'dps_volume_campaign_nov2026.pdf' },
  { html: 'dps_november_reels_2026.html',          pdf: 'dps_november_reels_2026.pdf' },
  { html: 'dps_november_reels_batch2_2026.html',  pdf: 'dps_november_reels_batch2_2026.pdf' },
  { html: 'yallapod_coaching_france_2027.html',   pdf: 'yallapod_coaching_france_2027.pdf' },
];

(async () => {
  const browser = await chromium.launch();

  for (const doc of docs) {
    const page = await browser.newPage();
    const filePath = path.resolve(__dirname, doc.html);
    await page.goto(`file://${filePath}`, { waitUntil: 'networkidle' });
    await page.pdf({
      path: path.resolve(__dirname, doc.pdf),
      format: 'A4',
      printBackground: true,
      margin: { top: '0', right: '0', bottom: '0', left: '0' },
    });
    await page.close();
    console.log(`PDF generated: ${doc.pdf}`);
  }

  await browser.close();
})();
