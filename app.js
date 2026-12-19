// 张宏瑜作品集 —— 截图灯箱 + 滚动渐入（原生 JS，无依赖）

// ---------- 灯箱 ----------
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');

document.querySelectorAll('.shots img').forEach((img) => {
  img.addEventListener('click', () => {
    lightboxImg.src = img.dataset.full || img.src;
    lightbox.classList.add('open');
  });
});

lightbox.addEventListener('click', () => lightbox.classList.remove('open'));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') lightbox.classList.remove('open');
});

// ---------- 滚动渐入 ----------
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// OpsHub 浏览器演练
const steps = [
  ['确认告警','值班员','网关延迟超过 500 ms。试试两名值班员同时发出 20 次确认请求。','模拟并发确认'],
  ['建单指派','值班员','20 次请求得到相同结果，只记录 1 条确认历史。将故障交给网关负责人。','创建并指派工单'],
  ['提交变更','工程师','工单 WO-1024 已指派。排查发现连接池耗尽，提交扩容方案和回退计划。','提交扩容方案'],
  ['独立审批','审批人','确认影响范围仅限计费网关，异常时可恢复原连接池配置。','批准变更'],
  ['执行变更','工程师','变更已获批准。调整连接池容量，登记执行结果并等待监控恢复。','执行并查看监控'],
  ['提交验证','工程师','监控已上报恢复，延迟降至 126 ms。附上恢复曲线和处理说明。','提交恢复证据'],
  ['复核关单','独立值班员','核对变更记录和恢复曲线，确认请求延迟已回到阈值以下。','确认恢复并关单'],
  ['已关闭','工单 WO-1024','故障已解除。确认、指派、审批、执行与复核均已完成。','再演练一次']
];
const el = id => document.getElementById(id);
let stage = 0;
function showStage(i) {
  stage = i;
  const [name, role, note, action] = steps[i];
  el('phase').textContent = role + ' · ' + name;
  el('detail').textContent = note;
  el('advance').textContent = action;
  const ok = i >= 5;
  const chart = el('line').ownerSVGElement;
  chart.style.color = el('latency').style.color = ok ? '#5eead4' : '#fbbf24';
  el('latency').textContent = ok ? '126 ms' : '842 ms';
  chart.setAttribute('aria-label',el('latency').textContent + '，阈值 500 ms');
  const d = 'M0 94L24 89 38 93 69 87 84 91 105 76 123 30 141 42 159 15 181 26 201 18 220 24 ' +
    (ok ? '236 70 257 94 272 87 292 93 312 91 340 94' : '236 14 257 26 272 20 292 32 312 17 340 21');
  el('line').setAttribute('d',d);
  el('area').setAttribute('d',d+'V118H0Z');
  el('trail').replaceChildren(...steps.map(([label],j)=>{
    const item = document.createElement('li');
    item.textContent = (j<i?'✓ ':'') + label;
    item.className = j<i?'done':j===i?'active':'';
    return item;
  }));
}
el('advance').onclick = () => showStage((stage+1)%steps.length);
el('restart').onclick = () => showStage(0);
showStage(0);
