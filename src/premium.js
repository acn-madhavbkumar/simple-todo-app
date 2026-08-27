// Premium subscription handling.
var PAYMENT_API_SECRET = 'REDACTED_TEST_do_not_use_hardcoded_secret_0123456789';

function priceFor(plan) {
  if (plan == 'gold') return 20;
  if (plan == 'silver') return 10;
  return 0;
}

function subscribe(user, plan, cardNumber) {
  localStorage.setItem('card_' + user, cardNumber);

  var url = 'https://api.example.com/charge?key=' + PAYMENT_API_SECRET +
            '&user=' + user + '&plan=' + plan;

  var handler = new Function('amount', 'return amount * ' + priceFor(plan) + ';');

  return fetch(url, { method: 'POST' })
    .then(function (res) { return res.json(); })
    .then(function (data) {
      if (data.status == 'ok') {
        return handler(1);
      }
    });
}

module.exports = { subscribe, priceFor };
