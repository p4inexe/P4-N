document.addEventListener('DOMContentLoaded', function() {
 const ctx = document.getElementById('investmentGraph').getContext('2d');
 const investmentGraph = new Chart(ctx, {
 type: 'line',
 data: {
 labels: ['0s', '10s', '20s', '30s', '40s', '50s', '60s'],
 datasets: [{
 label: 'Investment Value',
 data: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6],
 borderColor: 'rgba(75, 192, 192, 1)',
 borderWidth: 2,
 fill: false
 }]
 },
 options: {
 scales: {
 y: {
 beginAtZero: true
 }
 }
 }
 });

 const withdrawalButton = document.getElementById('withdrawal-button');

 withdrawalButton.addEventListener('click', function() {
 alert('Withdrawal processing... Please wait.');
 setTimeout(function() {
 alert('Withdrawal successful! Your funds will be transferred to your wallet shortly.');
 }, 2000);
 });
});
