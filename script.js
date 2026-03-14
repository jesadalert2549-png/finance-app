// สีหมวดค่าใช้จ่าย
const COLORS = ['#378ADD','#1D9E75','#D85A30','#D4537E','#BA7517','#534AB7','#639922','#E24B4A'];

let income     = 0;
let categories = [];
let chart      = null;

// ============================================================
// โหลดข้อมูลจาก PHP เมื่อเปิดหน้าเว็บ
// ============================================================
async function loadData() {
  const res  = await fetch('api/get.php');
  const data = await res.json();

  income     = parseFloat(data.income);
  categories = data.categories;

  document.getElementById('income').value = income;
  renderAll();
}

// ============================================================
// บันทึกรายได้
// ============================================================
async function saveIncome() {
  income = parseFloat(document.getElementById('income').value) || 0;

  await fetch('api/save.php', {
    method: 'POST',
    body: JSON.stringify({ type: 'income', income })
  });

  renderAll();
}

// ============================================================
// เพิ่มหมวดใหม่
// ============================================================
async function addCategory() {
  const name   = document.getElementById('new-name').value.trim();
  const amount = parseFloat(document.getElementById('new-amount').value) || 0;

  if (!name) {
    alert('กรุณากรอกชื่อหมวดด้วยครับ');
    return;
  }

  const color = COLORS[categories.length % COLORS.length];
  const res   = await fetch('api/save.php', {
    method: 'POST',
    body: JSON.stringify({ type: 'add_category', name, amount, color })
  });

  const data = await res.json();
  categories.push({ id: data.id, name, amount, color });

  // เคลียร์ช่องกรอก
  document.getElementById('new-name').value   = '';
  document.getElementById('new-amount').value = '';

  renderAll();
}

// ============================================================
// แก้ไขจำนวนเงินหมวด
// ============================================================
async function updateAmount(id, amount) {
  categories = categories.map(cat =>
    cat.id == id ? { ...cat, amount } : cat
  );

  await fetch('api/save.php', {
    method: 'POST',
    body: JSON.stringify({ type: 'update_category', id, amount })
  });

  renderAll();
}

// ============================================================
// ลบหมวด
// ============================================================
async function deleteCategory(id) {
  if (!confirm('ต้องการลบหมวดนี้ไหม?')) return;

  categories = categories.filter(cat => cat.id != id);

  await fetch('api/delete.php', {
    method: 'POST',
    body: JSON.stringify({ id })
  });

  renderAll();
}

// ============================================================
// วาดหน้าจอทั้งหมด
// ============================================================
function renderAll() {
  const total     = categories.reduce((s, c) => s + parseFloat(c.amount), 0);
  const remaining = income - total;
  const pct       = income > 0 ? Math.round(total / income * 100) : 0;

  // อัปเดตสรุปตัวเลข
  document.getElementById('total-exp').textContent  = '฿' + total.toLocaleString();
  document.getElementById('remaining').textContent  = '฿' + remaining.toLocaleString();
  document.getElementById('remaining').className    = 'metric-value ' + (remaining >= 0 ? 'success' : 'danger');
  document.getElementById('pct-used').textContent   = pct + '%';

  renderCategories();
  renderChart();
}

// ============================================================
// วาดรายการหมวด
// ============================================================
function renderCategories() {
  const list = document.getElementById('category-list');
  list.innerHTML = '';

  categories.forEach(cat => {
    const pct = income > 0 ? Math.round(parseFloat(cat.amount) / income * 100) : 0;

    list.innerHTML += `
      <div class="cat-row">
        <div class="cat-dot" style="background:${cat.color}"></div>
        <div class="cat-name">${cat.name}</div>
        <input
          class="cat-input"
          type="number"
          value="${cat.amount}"
          onchange="updateAmount(${cat.id}, parseFloat(this.value))"
        />
        <div class="cat-pct">${pct}%</div>
        <button class="cat-delete" onclick="deleteCategory(${cat.id})">✕</button>
      </div>
      <div class="bar-wrap">
        <div class="bar-inner" style="width:${Math.min(pct,100)}%;background:${cat.color}"></div>
      </div>
    `;
  });
}

// ============================================================
// วาดกราฟวงกลม
// ============================================================
function renderChart() {
  const data   = categories.map(c => parseFloat(c.amount));
  const labels = categories.map(c => c.name);
  const colors = categories.map(c => c.color);

  if (chart) {
    chart.data.labels                     = labels;
    chart.data.datasets[0].data          = data;
    chart.data.datasets[0].backgroundColor = colors;
    chart.update();
  } else {
    chart = new Chart(document.getElementById('chart'), {
      type: 'doughnut',
      data: {
        labels,
        datasets: [{ data, backgroundColor: colors, borderWidth: 0 }]
      },
      options: {
        responsive: true,
        plugins: { legend: { position: 'bottom' } }
      }
    });
  }
}

// ============================================================
// แสดงชื่อเดือนปัจจุบัน
// ============================================================
const now = new Date();
document.getElementById('month-label').textContent =
  now.toLocaleDateString('th-TH', { month: 'long', year: 'numeric' });

// โหลดข้อมูลตอนเปิดหน้าเว็บ
loadData();
