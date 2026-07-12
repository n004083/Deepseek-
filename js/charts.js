let chartInstances = {};

function destroyChart(canvasId) {
  if (chartInstances[canvasId]) {
    chartInstances[canvasId].destroy();
    delete chartInstances[canvasId];
  }
}

function initLoanTrendChart(canvasId) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;
  
  destroyChart(canvasId);
  
  chartInstances[canvasId] = new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
      datasets: [{
        label: '贷款申请金额(万元)',
        data: [120, 190, 150, 220, 280, 250, 310, 380, 340, 420, 480, 520],
        borderColor: 'rgb(34, 197, 94)',
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        tension: 0.4,
        fill: true
      }, {
        label: '审批通过金额(万元)',
        data: [100, 160, 130, 190, 240, 220, 280, 330, 300, 370, 420, 460],
        borderColor: 'rgb(249, 115, 22)',
        backgroundColor: 'rgba(249, 115, 22, 0.1)',
        tension: 0.4,
        fill: true
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top'
        }
      },
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });
}

function initCategoryPieChart(canvasId) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;
  
  destroyChart(canvasId);
  
  chartInstances[canvasId] = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['种植业', '养殖业', '农机购置', '土地流转', '其他'],
      datasets: [{
        data: [35, 28, 18, 12, 7],
        backgroundColor: [
          'rgb(34, 197, 94)',
          'rgb(249, 115, 22)',
          'rgb(59, 130, 246)',
          'rgb(168, 85, 247)',
          'rgb(107, 114, 128)'
        ]
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'right'
        }
      }
    }
  });
}

function initBankBarChart(canvasId) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;
  
  destroyChart(canvasId);
  
  chartInstances[canvasId] = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['农业银行', '建设银行', '工商银行', '邮储银行', '农商行'],
      datasets: [{
        label: '贷款产品数',
        data: [12, 8, 10, 6, 15],
        backgroundColor: 'rgba(34, 197, 94, 0.7)'
      }, {
        label: '累计放款(百万元)',
        data: [580, 420, 510, 350, 620],
        backgroundColor: 'rgba(249, 115, 22, 0.7)'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top'
        }
      },
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });
}
