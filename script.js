// Show a tab and hide others
function showTab(tabId) {
    const tabs = document.querySelectorAll('.tab-card');
    tabs.forEach(tab => tab.classList.remove('active'));
    document.getElementById(tabId).classList.add('active');
}

// Initial tab
showTab('dashboard');

// Utility function to create action buttons
function createActionButtons(onEdit, onDelete) {
    const td = document.createElement('td');

    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.className = 'action-btn edit';
    editBtn.onclick = onEdit;

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'action-btn delete';
    deleteBtn.onclick = onDelete;

    td.appendChild(editBtn);
    td.appendChild(deleteBtn);
    return td;
}

// Generic function to add row with edit/delete
function addRow(tableId, values, onEdit, onDelete) {
    const tbody = document.querySelector(`#${tableId} tbody`);
    const row = document.createElement('tr');
    values.forEach(val => {
        const td = document.createElement('td');
        td.textContent = val;
        row.appendChild(td);
    });
    row.appendChild(createActionButtons(onEdit, onDelete));
    tbody.appendChild(row);
    updateDashboardCounts();
}

// ===== Students =====
let studentId = 1;
document.getElementById('studentForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('studentName').value;
    const roll = document.getElementById('studentRoll').value;

    addRow('studentTable', [studentId++, name, roll],
        function () {
            document.getElementById('studentName').value = name;
            document.getElementById('studentRoll').value = roll;
            this.parentNode.parentNode.remove();
        },
        function () { this.parentNode.parentNode.remove(); }
    );
    this.reset();
});

// ===== Subjects =====
let subjectId = 1;
document.getElementById('subjectForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('subjectName').value;
    const code = document.getElementById('subjectCode').value;

    addRow('subjectTable', [subjectId++, name, code],
        function () {
            document.getElementById('subjectName').value = name;
            document.getElementById('subjectCode').value = code;
            this.parentNode.parentNode.remove();
        },
        function () { this.parentNode.parentNode.remove(); }
    );
    this.reset();
});

// ===== Teachers =====
let teacherId = 1;
document.getElementById('teacherForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('teacherName').value;
    const dept = document.getElementById('teacherDept').value;

    addRow('teacherTable', [teacherId++, name, dept],
        function () {
            document.getElementById('teacherName').value = name;
            document.getElementById('teacherDept').value = dept;
            this.parentNode.parentNode.remove();
        },
        function () { this.parentNode.parentNode.remove(); }
    );
    this.reset();
});

// ===== Attendance =====
let attendanceId = 1;
document.getElementById('attendanceForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const student = document.getElementById('attStudent').value;
    const date = document.getElementById('attDate').value;
    const status = document.getElementById('attStatus').value;

    addRow('attendanceTable', [attendanceId++, student, date, status],
        function () {
            document.getElementById('attStudent').value = student;
            document.getElementById('attDate').value = date;
            document.getElementById('attStatus').value = status;
            this.parentNode.parentNode.remove();
        },
        function () { this.parentNode.parentNode.remove(); }
    );
    this.reset();
});

// ===== Exams =====
let examId = 1;
document.getElementById('examForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('examName').value;
    const subject = document.getElementById('examSubject').value;
    const marks = document.getElementById('examMarks').value;

    addRow('examTable', [examId++, name, subject, marks],
        function () {
            document.getElementById('examName').value = name;
            document.getElementById('examSubject').value = subject;
            document.getElementById('examMarks').value = marks;
            this.parentNode.parentNode.remove();
        },
        function () { this.parentNode.parentNode.remove(); }
    );
    this.reset();
});

// ===== Fees =====
let feesId = 1;
document.getElementById('feesForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const student = document.getElementById('feeStudent').value;
    const amount = document.getElementById('feeAmount').value;

    addRow('feesTable', [feesId++, student, amount],
        function () {
            document.getElementById('feeStudent').value = student;
            document.getElementById('feeAmount').value = amount;
            this.parentNode.parentNode.remove();
        },
        function () { this.parentNode.parentNode.remove(); }
    );
    this.reset();
});

// ===== Dashboard Counts =====
function updateDashboardCounts() {
    document.querySelector('#dash-students span').textContent = document.querySelectorAll('#studentTable tbody tr').length;
    document.querySelector('#dash-teachers span').textContent = document.querySelectorAll('#teacherTable tbody tr').length;
    document.querySelector('#dash-subjects span').textContent = document.querySelectorAll('#subjectTable tbody tr').length;
    document.querySelector('#dash-exams span').textContent = document.querySelectorAll('#examTable tbody tr').length;
    document.querySelector('#dash-attendance span').textContent = document.querySelectorAll('#attendanceTable tbody tr').length;
    document.querySelector('#dash-fees span').textContent = document.querySelectorAll('#feesTable tbody tr').length;
}
