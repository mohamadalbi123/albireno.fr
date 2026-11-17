import {test} from 'node:test';import assert from 'node:assert/strict';
import {t,localePath,frenchPath,localeFromPath,measurementNumber} from '../lib/i18n.ts';
import {translations} from '../lib/translations.ts';
import {cabinetRates,itemRates,quoteOnlyLabels,emptyEstimate} from '../lib/kitchen-estimate.ts';
import {localizedEstimateMessage} from '../lib/localized-estimate.ts';
import {validateQuote,quoteMessage} from '../lib/quote-validation.ts';
test('French is default; explicit language routes roundtrip without touching APIs or external links',()=>{assert.equal(localeFromPath('/'),'fr');assert.equal(localeFromPath('/en/contact'),'en');assert.equal(localeFromPath('/ar/testing'),'ar');assert.equal(localeFromPath('/english'),'fr');assert.equal(localePath('/en/devis?service=installation','ar'),'/ar/devis?service=installation');assert.equal(localePath('/ar/testing','fr'),'/testing');assert.equal(frenchPath('/en'),'/');for(const path of ['https://example.com','mailto:albireno@icloud.com','tel:+33752952769','#contenu','/api/devis','/_next/image','/robots.txt'])assert.equal(localePath(path,'ar'),path);});
test('all 33 prices and quote-only labels have English and Arabic translations without modifying French',()=>{for(const [label] of [...Object.values(cabinetRates),...Object.values(itemRates)]){assert.equal(t(label,'fr'),label);assert.ok(translations[label]?.[0]);assert.ok(translations[label]?.[1]);}for(const label of Object.values(quoteOnlyLabels))assert.ok(translations[label]);});
test('Arabic and Persian decimal entry is normalised without accepting invalid quantities',()=>{assert.equal(measurementNumber('١٫٥'),1.5);assert.equal(measurementNumber('۲,۳۵'),2.35);assert.equal(measurementNumber('3,25'),3.25);assert.ok(Number.isNaN(measurementNumber('bad')));});
test('text fragments, metadata suffixes and accessible measurement labels translate consistently',()=>{assert.equal(t('  Demander un devis\n','en'),'  Request a quote\n');assert.match(t('Demande de devis cuisine à La Rochelle | ALBI RENO','en'),/Kitchen quotation request/);assert.match(t('Ajouter 0,1 m : Plan de travail stratifié','en'),/Laminate worktop/);assert.match(t('Plan de travail stratifié (m)','ar'),/سطح/);assert.equal(t('IKEA','ar'),'IKEA');});
test('the enquiry uses the selected language while retaining customer-entered text and canonical quantities',()=>{const estimate=emptyEstimate();estimate.items.oven=3;for(const language of ['en','ar'] as const){const checked=validateQuote({projectType:'installation',postcode:'17000',name:'Contact Français',email:'client@example.com',phone:'',comments:'Mon texte & الخاص',consent:true,website:'',token:'',language,installationEstimate:estimate});assert.equal(checked.valid,true);const message=quoteMessage(checked.data);assert.ok(message.includes('Contact Français'));assert.ok(message.includes('Mon texte & الخاص'));assert.ok(message.includes(t('Four encastrable',language)));assert.ok(localizedEstimateMessage(estimate,language).includes(t('Total indicatif',language)));}assert.equal(validateQuote({language:'de'}).valid,false);});

test('localized contact links preserve recipients and never translate customer drafts', async()=>{
 const {localizedHref}=await import('../lib/i18n.ts');
 const fixed='https://wa.me/33752952769?text='+encodeURIComponent('Bonjour, je souhaite vous parler de mon projet de cuisine.');
 assert.match(new URL(localizedHref(fixed,'ar')).searchParams.get('text')!,/مطبخي/);
 assert.equal(new URL(localizedHref(fixed,'en')).pathname,'/33752952769');
 const draft='https://wa.me/33752952769?text='+encodeURIComponent('Mon projet client & تفاصيل');
 assert.equal(localizedHref(draft,'ar'),draft);
 assert.equal(localizedHref('mailto:albireno@icloud.com','ar'),'mailto:albireno@icloud.com');
});
