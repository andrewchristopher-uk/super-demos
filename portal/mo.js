// Over the phone (MOTO) payments in the Super Business Portal: the Payment links builder set to the Over the phone tab, plus the Take payment step
(() => {
const ROWS = [
 ['taco','14:18','Taco order for Bristol office','GPA58T0D27JZC5E1GP','£486.50','','paid'],['hotdog','18 Nov, 11:07','Hot dog order for Sam’s birthday','HLK43Q3J70KED2X8HU','£357.75','25/11/26','paid'],
 ['burger','17 Nov, 09:36','Burger order for Oakfield school','','£928.40','19/11/26','expired'],['taco','16 Nov, 15:24','Taco order for Leeds fundraiser','','£1,276.25','05/12/26','unpaid'],
 ['hotdog','15 Nov, 12:51','Hot dog order for Harper & Co','WMY74H6T05YFJ3L5NV','£642.80','26/11/26','paid'],['burger','14 Nov, 18:09','Burger order for Maya’s wedding','BWD65A9U98MYP8R4TE','£3,465.00','','paid'],
 ['burger','13 Nov, 10:33','Burger order for Riverside fair','','£815.60','02/12/26','unpaid'],['hotdog','12 Nov, 13:46','Hot dog order for Alex’s 40th','RUB09G7J10TWM4X8HL','£1,042.50','21/11/26','paid'],
 ['taco','11 Nov, 17:22','Taco order for Camden launch','','£2,738.90','18/11/26','expired'],['burger','10 Nov, 08:58','Burger order for Friday supper club','GXA38T8D09ARC1E9QP','£564.25','26/11/26','paid'],
 ['taco','8 Nov, 14:05','Taco order for Flamingo Club','HUK27Q1J58BND6F0HC','£1,487.00','15/11/26','paid'],['burger','7 Nov, 11:39','Burger order for Bath reception','','£2,395.75','11/11/26','expired'],
 ['hotdog','6 Nov, 16:17','Hot dog order for Priya’s hen party','QFJ58K0M85SHC1N3QP','£726.40','','paid'],['taco','5 Nov, 12:28','Taco order for Henley regatta','','£4,182.50','','unpaid'],
 ['burger','3 Nov, 09:44','Burger order for Green Lane market','NDG78H2B49QXA5C7EV','£389.90','19/11/26','paid'],['taco','2 Nov, 15:53','Taco order for Brighton social','FJH69E5Q72ZLK4D0XS','£1,654.20','17/11/26','paid'],
 ['taco','1 Nov, 18:26','Taco order for Rosewood wedding','','£2,916.00','06/11/26','expired'],['hotdog','31 Oct, 10:12','Hot dog order for York film night','CBN12P4R07WMQ9J7UB','£472.65','07/11/26','paid'],
 ['burger','29 Oct, 13:57','Burger order for Joel’s wedding','NMY10Z4K27GPA9U3ND','£3,248.50','20/11/26','paid'],['taco','28 Oct, 17:08','Taco order for Old Mill quiz night','','£685.30','23/11/26','unpaid'],
 ['hotdog','27 Oct, 11:48','Hot dog order for Soho reception','RUT43Q5S34BND4F6HC','£1,892.75','07/11/26','paid'],['burger','25 Oct, 14:31','Burger order for Liverpool party','','£934.80','30/10/26','expired'],
 ['hotdog','23 Oct, 09:19','Hot dog order for Reading festival','QXS36K4M47AHU7E7QX','£5,126.40','','paid'],['burger','21 Oct, 16:04','Burger order for Paddington fair','ZLB25Q1J52KWM2F4HC','£1,368.25','24/10/26','paid']];
const field = (id, label, icon) => `<div class="field" style="gap:6px"><div style="font-size:14px;color:var(--navy)">${label}</div><div class="in" id="${id}"><span class="grow"></span>${icon ? `<img src="portal/${icon}.png" alt="" style="height:14px">` : ''}</div></div>`;
const card = mob => `<div style="border:2px solid var(--navy);border-radius:16px;background:#fff;padding:14px ${mob ? 14 : 26}px 20px 12px">
  <div style="display:flex;align-items:center;gap:8px;font-weight:600">${ic('Card', 24)}Card<span style="margin-left:auto">${ic('CheckFill', 22)}</span></div>
  <div style="font-size:10px;margin:12px 0 4px 14px">All fields are required unless marked otherwise.</div>
  <div style="display:flex;flex-direction:column;gap:12px;padding-left:14px">
   ${field('tName', 'Name on card', 'ic-name')}
   <div>${field('tNum', 'Card number')}<img src="portal/brand/cards.svg" alt="" style="height:16px;margin-top:4px"></div>
   <div style="display:flex;gap:8px"><div style="flex:1">${field('tExp', 'Expiry date', 'ic-exp')}<div style="font-size:10px;margin-top:4px">Front of card in MM/YY format</div></div><div style="flex:1">${field('tCvc', 'Security code', 'ic-cvc')}<div style="font-size:10px;margin-top:4px">3 digits on back of card</div></div></div>
   ${field('tPost', 'Postal code')}</div></div>`;
const summary = `<div style="background:#fff;border-radius:24px;padding:16px"><div style="font-weight:600;font-size:16px;margin-bottom:12px">Summary</div><div style="background:var(--grey);border-radius:12px;height:56px;display:flex;align-items:center;justify-content:space-between;padding:0 8px;font-weight:600;font-size:16px"><span>Total to pay</span><span>£2,184.00</span></div></div>`;
const take = () => `<div class="pane" data-p="4"><div class="bd">
  <div class="ttl"><div class="h3">Take payment</div><div class="body">Enter the customer’s card details</div></div>
  <div style="display:flex;gap:24px;align-items:flex-start"><div style="width:584px">${card()}</div><div style="flex:1">${summary}</div></div>
 </div><div class="ft"><div class="btn dark" id="dPay">Pay £2,184.00${ic('ArrowRight', 16)}</div></div></div>`;
const mTake = () => `<div class="pane" data-p="4"><div class="bd">
  <div class="ttl" style="margin-bottom:16px"><div class="h3">Take payment</div><div class="body">Enter the customer’s card details</div></div>
  ${card(1)}
 </div><div class="ft"><div class="btn dark" id="mPay">Pay £2,184.00${ic('ArrowRight', 16)}</div></div></div>`;
PL.use({ tab: 1, title: 'Over the phone', desc: 'Take payments over the phone. This needs activating in settings.', btnIcon: 'Phone', btn: 'Payment over the phone', mBtnIcon: 'Phone', mBtn: 'Payment over the phone',
 rows: ROWS, newRow: ['hotdog','16:42','Hot dog order for Emma’s wedding','','£2,184.00','','unpaid'], newId: 'HDM52R8T14KQX7C3WE',
 icon: 'Phone', flyTitle: 'Payment over the phone', steps: ['Set up payment', 'Order details', 'Address', 'Additional options', 'Take payment'], setupT: 'Set up your payment', setupD: 'This payment can be edited until it\'s paid, expired or deleted.', mSetupD: 'This payment can be edited until it\'s paid, expired or deleted.',
 art: 'portal/phone-art.png', last: 'Next - Take payment', take, mTake });
})();
