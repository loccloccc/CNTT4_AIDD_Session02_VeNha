/**
 * Phần B. Đếm việc quá hạn của từng người phụ trách tại thời điểm now.
 * @param {Array} tasks danh sách việc
 * @param {Date} now thời điểm xem báo cáo
 * @returns {Object} số việc quá hạn theo tên người, ví dụ { Nam: 2, 'Chưa giao': 1 }
 */
function countOverdueByAssignee(tasks, now) {
  if (!(now instanceof Date) || Number.isNaN(now.getTime())) {
    throw new Error('Thời điểm không hợp lệ');
  }

  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  const counts = {};

  for (const task of tasks) {
    if (task.done === true || typeof task.due !== 'string') {
      continue;
    }

    const dueMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(task.due);
    if (!dueMatch) {
      continue;
    }

    const year = Number(dueMatch[1]);
    const month = Number(dueMatch[2]);
    const day = Number(dueMatch[3]);
    const daysInMonth = [
      31,
      year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0) ? 29 : 28,
      31,
      30,
      31,
      30,
      31,
      31,
      30,
      31,
      30,
      31,
    ];

    if (month < 1 || month > 12 || day < 1 || day > daysInMonth[month - 1] || task.due >= today) {
      continue;
    }

    const assignee = typeof task.assignee === 'string' && task.assignee.trim()
      ? task.assignee.trim()
      : 'Chưa giao';

    if (Object.prototype.hasOwnProperty.call(counts, assignee)) {
      counts[assignee] += 1;
    } else {
      Object.defineProperty(counts, assignee, {
        value: 1,
        enumerable: true,
        configurable: true,
        writable: true,
      });
    }
  }

  return counts;
}
module.exports = { countOverdueByAssignee };
