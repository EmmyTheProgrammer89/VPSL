```javascript
/* =====================================================
   VPSL - VIRTUAL PORTABLE SCIENCE LABORATORY
   MAIN JAVASCRIPT FILE
===================================================== */


/* =====================================================
   1. STORAGE SYSTEM
===================================================== */

function getData(key, defaultValue = []) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : defaultValue;
    } catch (error) {
        console.error("Storage reading error:", error);
        return defaultValue;
    }
}

function saveData(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
        return true;
    } catch (error) {
        console.error("Storage saving error:", error);
        alert("Unable to save data in this browser.");
        return false;
    }
}

function generateID() {
    return Date.now().toString(36) +
        Math.random().toString(36).substring(2, 9);
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function(char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        }[char];
    });
}

function formatDate(date) {
    if (!date) return "No date";

    return new Date(date).toLocaleDateString();
}


/* =====================================================
   2. DATA COLLECTIONS
===================================================== */

function getClassrooms() {
    return getData("vpslClassrooms");
}

function getAssignments() {
    return getData("vpslAssignments");
}

function getAnnouncements() {
    return getData("vpslAnnouncements");
}

function getSubmissions() {
    return getData("vpslSubmissions");
}

function getNotes() {
    return getData("vpslNotes");
}


/* =====================================================
   3. CLASSROOM MANAGEMENT
===================================================== */

function generateClassCode() {
    return "VPSL" +
        Math.random().toString(36).substring(2, 7).toUpperCase();
}

function createClassroom(event) {
    event.preventDefault();

    const name = document.getElementById("className")?.value.trim();
    const subject = document.getElementById("classSubject")?.value;

    if (!name || !subject) {
        alert("Please complete all classroom details.");
        return;
    }

    const classrooms = getClassrooms();

    const classroom = {
        id: generateID(),
        name: name,
        subject: subject,
        code: generateClassCode(),
        students: [],
        createdAt: new Date().toISOString()
    };

    classrooms.push(classroom);

    if (!saveData("vpslClassrooms", classrooms)) return;

    document.getElementById("createClassForm").reset();

    renderTeacherClassrooms();
    updateTeacherDashboard();

    alert("Classroom created successfully!\nJoin code: " + classroom.code);
}

function renderTeacherClassrooms() {
    const container = document.getElementById("teacherClassrooms");

    if (!container) return;

    const classrooms = getClassrooms();

    if (classrooms.length === 0) {
        container.innerHTML =
            '<div class="empty-state">You have not created any classrooms yet.</div>';
        return;
    }

    container.innerHTML = classrooms.map(classroom => `
        <div class="classroom-card">
            <h3>${escapeHTML(classroom.name)}</h3>
            <p>Subject: ${escapeHTML(classroom.subject)}</p>
            <p>Students: ${classroom.students.length}</p>

            <p>
                Join Code:
                <strong>${escapeHTML(classroom.code)}</strong>
            </p>

            <button class="form-button"
                onclick="copyClassCode('${escapeHTML(classroom.code)}')">
                Copy Code
            </button>
        </div>
    `).join("");
}

function copyClassCode(code) {
    if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(code)
            .then(() => alert("Class code copied!"))
            .catch(() => prompt("Copy this classroom code:", code));
    } else {
        prompt("Copy this classroom code:", code);
    }
}


/* =====================================================
   4. STUDENT PROFILE
===================================================== */

function getStudentProfile() {
    return getData("vpslStudentProfile", null);
}

function saveStudentProfile(name) {
    const profile = getStudentProfile() || {
        id: generateID(),
        name: name
    };

    profile.name = name;

    saveData("vpslStudentProfile", profile);
    localStorage.setItem("vpslStudentName", name);

    return profile;
}


/* =====================================================
   5. STUDENT JOIN CLASSROOM
===================================================== */

function joinClassroom(event) {
    event.preventDefault();

    const name = document.getElementById("studentName")?.value.trim();
    const code = document.getElementById("classCode")?.value.trim().toUpperCase();

    if (!name || !code) {
        alert("Enter your name and classroom code.");
        return;
    }

    const classrooms = getClassrooms();

    const classroom = classrooms.find(item =>
        item.code.toUpperCase() === code
    );

    if (!classroom) {
        alert("Classroom not found. Please check the code.");
        return;
    }

    const profile = saveStudentProfile(name);

    const alreadyJoined = classroom.students.some(student =>
        student.id === profile.id
    );

    if (!alreadyJoined) {
        classroom.students.push({
            id: profile.id,
            name: name,
            joinedAt: new Date().toISOString()
        });

        saveData("vpslClassrooms", classrooms);
    }

    document.getElementById("joinClassForm").reset();

    renderStudentClassrooms();
    renderStudentAssignments();
    renderStudentAnnouncements();
    updateStudentDashboard();

    alert("You successfully joined " + classroom.name + "!");
}

function renderStudentClassrooms() {
    const container = document.getElementById("studentClassrooms");

    if (!container) return;

    const profile = getStudentProfile();

    if (!profile) {
        container.innerHTML =
            '<div class="empty-state">Join a classroom to get started.</div>';
        return;
    }

    const classrooms = getClassrooms().filter(classroom =>
        classroom.students.some(student => student.id === profile.id)
    );

    if (classrooms.length === 0) {
        container.innerHTML =
            '<div class="empty-state">You have not joined any classrooms.</div>';
        return;
    }

    container.innerHTML = classrooms.map(classroom => `
        <div class="classroom-card">
            <h3>${escapeHTML(classroom.name)}</h3>
            <p>Subject: ${escapeHTML(classroom.subject)}</p>
            <span class="status">Joined</span>
        </div>
    `).join("");
}


/* =====================================================
   6. TEACHER ASSIGNMENTS
===================================================== */

function createAssignment(event) {
    event.preventDefault();

    const classroomId =
        document.getElementById("assignmentClass")?.value;

    const subject =
        document.getElementById("experimentSubject")?.value;

    const title =
        document.getElementById("experimentTitle")?.value.trim();

    const instructions =
        document.getElementById("assignmentInstructions")?.value.trim();

    const deadline =
        document.getElementById("assignmentDeadline")?.value;

    if (!classroomId || !subject || !title || !instructions || !deadline) {
        alert("Please complete all assignment details.");
        return;
    }

    const classroom = getClassrooms().find(item =>
        item.id === classroomId
    );

    if (!classroom) {
        alert("Please select a valid classroom.");
        return;
    }

    const assignments = getAssignments();

    assignments.push({
        id: generateID(),
        classroomId: classroomId,
        classroomName: classroom.name,
        subject: subject,
        title: title,
        instructions: instructions,
        deadline: deadline,
        createdAt: new Date().toISOString()
    });

    if (!saveData("vpslAssignments", assignments)) return;

    document.getElementById("assignmentForm").reset();

    renderTeacherAssignments();
    renderStudentAssignments();
    updateTeacherDashboard();

    alert("Experiment assigned successfully!");
}

function renderAssignmentClassOptions() {
    const select = document.getElementById("assignmentClass");

    if (!select) return;

    const classrooms = getClassrooms();

    select.innerHTML =
        '<option value="">Select Classroom</option>' +
        classrooms.map(classroom => `
            <option value="${escapeHTML(classroom.id)}">
                ${escapeHTML(classroom.name)}
            </option>
        `).join("");
}

function renderAnnouncementClassOptions() {
    const select = document.getElementById("announcementClass");

    if (!select) return;

    select.innerHTML =
        '<option value="">Select Classroom</option>' +
        getClassrooms().map(classroom => `
            <option value="${escapeHTML(classroom.id)}">
                ${escapeHTML(classroom.name)}
            </option>
        `).join("");
}

function renderTeacherAssignments() {
    const container = document.getElementById("teacherAssignments");

    if (!container) return;

    const assignments = getAssignments();

    if (assignments.length === 0) {
        container.innerHTML =
            '<div class="empty-state">No experiments have been assigned yet.</div>';
        return;
    }

    container.innerHTML = assignments.map(assignment => `
        <div class="assignment-card">
            <h3>${escapeHTML(assignment.title)}</h3>
            <p>Subject: ${escapeHTML(assignment.subject)}</p>
            <p>Class: ${escapeHTML(assignment.classroomName)}</p>
            <p>Deadline: ${formatDate(assignment.deadline)}</p>
            <p>${escapeHTML(assignment.instructions)}</p>
        </div>
    `).join("");
}


/* =====================================================
   7. STUDENT VIEW ASSIGNMENTS
===================================================== */

function renderStudentAssignments() {
    const container = document.getElementById("studentAssignments");

    if (!container) return;

    const profile = getStudentProfile();

    if (!profile) {
        container.innerHTML =
            '<div class="empty-state">Join a classroom to see assignments.</div>';
        return;
    }

    const classrooms = getClassrooms().filter(classroom =>
        classroom.students.some(student => student.id === profile.id)
    );

    const classroomIDs = classrooms.map(classroom => classroom.id);

    const assignments = getAssignments().filter(assignment =>
        classroomIDs.includes(assignment.classroomId)
    );

    if (assignments.length === 0) {
        container.innerHTML =
            '<div class="empty-state">No experiments assigned yet.</div>';
        return;
    }

    const submissions = getSubmissions();

    container.innerHTML = assignments.map(assignment => {
        const submitted = submissions.some(submission =>
            submission.assignmentId === assignment.id &&
            submission.studentId === profile.id
        );

        const link =
            `../laboratory/experiment.html?subject=${encodeURIComponent(assignment.subject)}` +
            `&title=${encodeURIComponent(assignment.title)}` +
            `&assignmentId=${encodeURIComponent(assignment.id)}`;

        return `
            <div class="assignment-card">
                <h3>${escapeHTML(assignment.title)}</h3>
                <p>Subject: ${escapeHTML(assignment.subject)}</p>
                <p>Class: ${escapeHTML(assignment.classroomName)}</p>
                <p>Deadline: ${formatDate(assignment.deadline)}</p>
                <p>${escapeHTML(assignment.instructions)}</p>

                <span class="status">
                    ${submitted ? "Submitted" : "Not Submitted"}
                </span>

                <br><br>

                <a href="${link}" class="btn btn-primary">
                    ${submitted ? "Open Experiment Again" : "Start Experiment"}
                </a>
            </div>
        `;
    }).join("");
}


/* =====================================================
   8. CLASSROOM ANNOUNCEMENTS
===================================================== */

function createAnnouncement(event) {
    event.preventDefault();

    const classroomId =
        document.getElementById("announcementClass")?.value;

    const message =
        document.getElementById("announcementText")?.value.trim();

    if (!classroomId || !message) {
        alert("Select a classroom and write an announcement.");
        return;
    }

    const classroom = getClassrooms().find(item =>
        item.id === classroomId
    );

    if (!classroom) return;

    const announcements = getAnnouncements();

    announcements.push({
        id: generateID(),
        classroomId: classroomId,
        classroomName: classroom.name,
        message: message,
        createdAt: new Date().toISOString()
    });

    if (!saveData("vpslAnnouncements", announcements)) return;

    document.getElementById("announcementForm").reset();

    renderTeacherAnnouncements();
    renderStudentAnnouncements();

    alert("Announcement published!");
}

function renderTeacherAnnouncements() {
    const container = document.getElementById("teacherAnnouncements");

    if (!container) return;

    const announcements = getAnnouncements();

    if (announcements.length === 0) {
        container.innerHTML =
            '<div class="empty-state">No announcements yet.</div>';
        return;
    }

    container.innerHTML = announcements.map(item => `
        <div class="announcement-card">
            <h3>${escapeHTML(item.classroomName)}</h3>
            <p>${escapeHTML(item.message)}</p>
            <small>${formatDate(item.createdAt)}</small>
        </div>
    `).join("");
}

function renderStudentAnnouncements() {
    const container = document.getElementById("studentAnnouncements");

    if (!container) return;

    const profile = getStudentProfile();

    if (!profile) {
        container.innerHTML =
            '<div class="empty-state">Join a classroom to receive announcements.</div>';
        return;
    }

    const classrooms = getClassrooms().filter(classroom =>
        classroom.students.some(student => student.id === profile.id)
    );

    const classroomIDs = classrooms.map(classroom => classroom.id);

    const announcements = getAnnouncements().filter(item =>
        classroomIDs.includes(item.classroomId)
    );

    if (announcements.length === 0) {
        container.innerHTML =
            '<div class="empty-state">No announcements for your classrooms.</div>';
        return;
    }

    container.innerHTML = announcements.map(item => `
        <div class="announcement-card">
            <h3>${escapeHTML(item.classroomName)}</h3>
            <p>${escapeHTML(item.message)}</p>
            <small>${formatDate(item.createdAt)}</small>
        </div>
    `).join("");
}


/* =====================================================
   9. STUDENT EXPERIMENT SUBMISSIONS
===================================================== */

function submitExperiment(event) {
    event.preventDefault();

    const profile = getStudentProfile();

    if (!profile) {
        alert("Please join a classroom before submitting.");
        return;
    }

    const assignmentId =
        document.getElementById("submissionAssignment")?.value;

    const observations =
        document.getElementById("observations")?.value.trim();

    const conclusion =
        document.getElementById("conclusion")?.value.trim();

    if (!assignmentId || !observations || !conclusion) {
        alert("Please complete your observations and conclusion.");
        return;
    }

    const assignment = getAssignments().find(item =>
        item.id === assignmentId
    );

    if (!assignment) {
        alert("Assignment not found.");
        return;
    }

    const submissions = getSubmissions();

    const existingIndex = submissions.findIndex(item =>
        item.assignmentId === assignmentId &&
        item.studentId === profile.id
    );

    const submission = {
        id: existingIndex >= 0
            ? submissions[existingIndex].id
            : generateID(),

        assignmentId: assignmentId,
        studentId: profile.id,
        studentName: profile.name,
        classroomId: assignment.classroomId,
        title: assignment.title,
        observations: observations,
        conclusion: conclusion,
        submittedAt: new Date().toISOString(),

        marks: existingIndex >= 0
            ? submissions[existingIndex].marks
            : null,

        feedback: existingIndex >= 0
            ? submissions[existingIndex].feedback
            : ""
    };

    if (existingIndex >= 0) {
        submissions[existingIndex] = submission;
    } else {
        submissions.push(submission);
    }

    if (!saveData("vpslSubmissions", submissions)) return;

    const message = document.getElementById("submissionMessage");

    if (message) {
        message.textContent = "Your experiment was submitted successfully!";
    }

    renderSubmissionHistory();
    updateStudentDashboard();

    alert("Experiment submitted successfully!");
}


/* =====================================================
   10. TEACHER REVIEW AND GRADING
===================================================== */

function renderTeacherSubmissions() {
    const container = document.getElementById("studentSubmissions");

    if (!container) return;

    const submissions = getSubmissions();

    if (submissions.length === 0) {
        container.innerHTML =
            '<div class="empty-state">No student submissions yet.</div>';
        return;
    }

    container.innerHTML = submissions.map(submission => `
        <div class="submission-card">
            <h3>${escapeHTML(submission.studentName)}</h3>

            <p>Experiment: ${escapeHTML(submission.title)}</p>

            <p>
                Submitted: ${formatDate(submission.submittedAt)}
            </p>

            <h4>Observations</h4>
            <p>${escapeHTML(submission.observations)}</p>

            <h4>Conclusion</h4>
            <p>${escapeHTML(submission.conclusion)}</p>

            <div class="form-group">
                <label>Marks (0-100)</label>
                <input type="number"
                    id="marks-${escapeHTML(submission.id)}"
                    min="0" max="100"
                    value="${submission.marks ?? ""}">
            </div>

            <div class="form-group">
                <label>Teacher Feedback</label>
                <textarea id="feedback-${escapeHTML(submission.id)}">${escapeHTML(submission.feedback || "")}</textarea>
            </div>

            <button class="form-button"
                onclick="gradeSubmission('${escapeHTML(submission.id)}')">
                Save Marks and Feedback
            </button>
        </div>
    `).join("");
}

function gradeSubmission(submissionId) {
    const marksInput = document.getElementById("marks-" + submissionId);
    const feedbackInput = document.getElementById("feedback-" + submissionId);

    if (!marksInput || !feedbackInput) return;

    const marks = Number(marksInput.value);
    const feedback = feedbackInput.value.trim();

    if (marksInput.value === "" || !Number.isFinite(marks) ||
        marks < 0 || marks > 100) {
        alert("Enter marks between 0 and 100.");
        return;
    }

    const submissions = getSubmissions();

    const submission = submissions.find(item =>
        item.id === submissionId
    );

    if (!submission) return;

    submission.marks = marks;
    submission.feedback = feedback;
    submission.gradedAt = new Date().toISOString();

    if (!saveData("vpslSubmissions", submissions)) return;

    renderTeacherSubmissions();
    renderSubmissionHistory();
    updateStudentDashboard();

    alert("Marks and feedback saved!");
}


/* =====================================================
   11. STUDENT SUBMISSION HISTORY
===================================================== */

function renderSubmissionHistory() {
    const container = document.getElementById("submissionHistory");

    if (!container) return;

    const profile = getStudentProfile();

    if (!profile) {
        container.innerHTML =
            '<div class="empty-state">No student profile found.</div>';
        return;
    }

    const submissions = getSubmissions().filter(item =>
        item.studentId === profile.id
    );

    if (submissions.length === 0) {
        container.innerHTML =
            '<div class="empty-state">You have not submitted any experiments yet.</div>';
        return;
    }

    container.innerHTML = submissions.map(item => `
        <div class="submission-card">
            <h3>${escapeHTML(item.title)}</h3>

            <p>Submitted: ${formatDate(item.submittedAt)}</p>

            <p>
                Marks:
                <strong>${item.marks === null ? "Not graded" : escapeHTML(item.marks + "/100")}</strong>
            </p>

            <p>Teacher Feedback:</p>
            <p>${escapeHTML(item.feedback || "No feedback yet.")}</p>
        </div>
    `).join("");
}


/* =====================================================
   12. STUDENT NOTEBOOK
===================================================== */

function saveNote(event) {
    event.preventDefault();

    const profile = getStudentProfile();

    if (!profile) {
        alert("Please create your student profile first.");
        return;
    }

    const title = document.getElementById("noteTitle")?.value.trim();
    const content = document.getElementById("noteContent")?.value.trim();

    if (!title || !content) {
        alert("Please enter a title and note.");
        return;
    }

    const notes = getNotes();

    notes.push({
        id: generateID(),
        studentId: profile.id,
        title: title,
        content: content,
        createdAt: new Date().toISOString()
    });

    if (!saveData("vpslNotes", notes)) return;

    document.getElementById("notebookForm").reset();

    renderStudentNotes();

    alert("Note saved successfully!");
}

function renderStudentNotes() {
    const container = document.getElementById("savedNotes");

    if (!container) return;

    const profile = getStudentProfile();

    if (!profile) {
        container.innerHTML =
            '<div class="empty-state">Your notebook is waiting for your first note.</div>';
        return;
    }

    const notes = getNotes().filter(note =>
        note.studentId === profile.id
    );

    if (notes.length === 0) {
        container.innerHTML =
            '<div class="empty-state">No notes saved yet.</div>';
        return;
    }

    container.innerHTML = notes.map(note => `
        <div class="note-card">
            <h3>${escapeHTML(note.title)}</h3>
            <p>${escapeHTML(note.content)}</p>
            <small>${formatDate(note.createdAt)}</small>

            <br><br>

            <button class="form-button"
                onclick="deleteNote('${escapeHTML(note.id)}')">
                Delete Note
            </button>
        </div>
    `).join("");
}

function deleteNote(noteId) {
    if (!confirm("Are you sure you want to delete this note?")) return;

    const profile = getStudentProfile();

    const notes = getNotes().filter(note =>
        !(note.id === noteId && note.studentId === profile?.id)
    );

    saveData("vpslNotes", notes);

    renderStudentNotes();
}


/* =====================================================
   13. TEACHER DASHBOARD STATISTICS
===================================================== */

function updateTeacherDashboard() {
    const classrooms = getClassrooms();
    const assignments = getAssignments();
    const submissions = getSubmissions();

    const studentIDs = new Set();

    classrooms.forEach(classroom => {
        classroom.students.forEach(student => {
            studentIDs.add(student.id);
        });
    });

    const classroomCount = document.getElementById("classroomCount");
    const studentCount = document.getElementById("studentCount");
    const assignmentCount = document.getElementById("assignmentCount");
    const submissionCount = document.getElementById("submissionCount");

    if (classroomCount) classroomCount.textContent = classrooms.length;
    if (studentCount) studentCount.textContent = studentIDs.size;
    if (assignmentCount) assignmentCount.textContent = assignments.length;
    if (submissionCount) submissionCount.textContent = submissions.length;
}


/* =====================================================
   14. STUDENT DASHBOARD STATISTICS
===================================================== */

function updateStudentDashboard() {
    const profile = getStudentProfile();

    if (!profile) return;

    const classrooms = getClassrooms().filter(classroom =>
        classroom.students.some(student => student.id === profile.id)
    );

    const classroomIDs = classrooms.map(item => item.id);

    const assignments = getAssignments().filter(item =>
        classroomIDs.includes(item.classroomId)
    );

    const submissions = getSubmissions().filter(item =>
        item.studentId === profile.id
    );

    const graded = submissions.filter(item =>
        item.marks !== null && item.marks !== undefined
    );

    const average = graded.length
        ? graded.reduce((total, item) => total + Number(item.marks), 0) /
            graded.length
        : 0;

    const classroomCount =
        document.getElementById("studentClassroomCount");

    const assignmentCount =
        document.getElementById("studentAssignmentCount");

    const completedCount =
        document.getElementById("completedAssignmentCount");

    const averageMarks =
        document.getElementById("studentAverageMarks");

    if (classroomCount) classroomCount.textContent = classrooms.length;

    if (assignmentCount) assignmentCount.textContent = assignments.length;

    if (completedCount) {
        completedCount.textContent = submissions.length;
    }

    if (averageMarks) {
        averageMarks.textContent =
            graded.length ? average.toFixed(1) + "%" : "N/A";
    }
}


/* =====================================================
   15. TEACHER REPORTS
===================================================== */

function renderTeacherReports() {
    const container = document.getElementById("teacherReports");

    if (!container) return;

    const submissions = getSubmissions();
    const graded = submissions.filter(item =>
        item.marks !== null && item.marks !== undefined
    );

    if (submissions.length === 0) {
        container.innerHTML =
            '<div class="empty-state">Reports will appear when students submit experiments.</div>';
        return;
    }

    const average = graded.length
        ? graded.reduce((total, item) => total + Number(item.marks), 0) /
            graded.length
        : 0;

    container.innerHTML = `
        <div class="dashboard-card">
            <h3>Total Submissions</h3>
            <strong>${submissions.length}</strong>
        </div>

        <div class="dashboard-card">
            <h3>Graded Submissions</h3>
            <strong>${graded.length}</strong>
        </div>

        <div class="dashboard-card">
            <h3>Average Marks</h3>
            <strong>${graded.length ? average.toFixed(1) + "%" : "N/A"}</strong>
        </div>
    `;
}


/* =====================================================
   16. AI TUTOR INTERFACE
===================================================== */

function toggleAI() {
    const chat = document.getElementById("aiChat");

    if (!chat) return;

    chat.classList.toggle("active");
}

function sendQuestion() {
    const input = document.getElementById("aiQuestion");
    const messages = document.getElementById("chatMessages");

    if (!input || !messages) return;

    const question = input.value.trim();

    if (!question) return;

    const userMessage = document.createElement("div");
    userMessage.className = "user-message";
    userMessage.textContent = question;

    messages.appendChild(userMessage);

    const botMessage = document.createElement("div");
    botMessage.className = "bot-message";
    botMessage.textContent =
        "Thank you for your question! The VPSL AI Tutor interface is ready, but it needs a secure AI backend connection before it can generate real answers.";

    messages.appendChild(botMessage);

    input.value = "";

    messages.scrollTop = messages.scrollHeight;
}


/* =====================================================
   17. HOME PAGE
===================================================== */

function updateCurrentYear() {
    const year = document.getElementById("currentYear");

    if (year) {
        year.textContent = new Date().getFullYear();
    }
}


/* =====================================================
   18. PAGE INITIALIZATION
===================================================== */

function initializeVPSL() {

    // Homepage
    updateCurrentYear();

    // Teacher dashboard
    renderTeacherClassrooms();
    renderTeacherAssignments();
    renderTeacherAnnouncements();
    renderTeacherSubmissions();
    renderAssignmentClassOptions();
    renderAnnouncementClassOptions();
    renderTeacherReports();
    updateTeacherDashboard();

    // Student dashboard
    renderStudentClassrooms();
    renderStudentAssignments();
    renderStudentAnnouncements();
    renderSubmissionHistory();
    renderStudentNotes();
    updateStudentDashboard();

    // Restore student name
    const studentNameInput = document.getElementById("studentName");
    const savedName = localStorage.getItem("vpslStudentName");

    if (studentNameInput && savedName) {
        studentNameInput.value = savedName;
    }

    // Populate submission assignment selector
    const submissionSelect =
        document.getElementById("submissionAssignment");

    if (submissionSelect) {
        const profile = getStudentProfile();

        const classrooms = profile
            ? getClassrooms().filter(classroom =>
                classroom.students.some(student =>
                    student.id === profile.id
                )
            )
            : [];

        const classroomIDs = classrooms.map(item => item.id);

        const assignments = getAssignments().filter(item =>
            classroomIDs.includes(item.classroomId)
        );

        submissionSelect.innerHTML =
            '<option value="">Select Experiment</option>' +
            assignments.map(item => `
                <option value="${escapeHTML(item.id)}">
                    ${escapeHTML(item.title)}
                </option>
            `).join("");
    }
}


/* =====================================================
   19. FORM EVENT LISTENERS
===================================================== */

document.addEventListener("DOMContentLoaded", function() {

    const createClassForm =
        document.getElementById("createClassForm");

    if (createClassForm) {
        createClassForm.addEventListener("submit", createClassroom);
    }

    const joinClassForm =
        document.getElementById("joinClassForm");

    if (joinClassForm) {
        joinClassForm.addEventListener("submit", joinClassroom);
    }

    const assignmentForm =
        document.getElementById("assignmentForm");

    if (assignmentForm) {
        assignmentForm.addEventListener("submit", createAssignment);
    }

    const announcementForm =
        document.getElementById("announcementForm");

    if (announcementForm) {
        announcementForm.addEventListener("submit", createAnnouncement);
    }

    const submissionForm =
        document.getElementById("submissionForm");

    if (submissionForm) {
        submissionForm.addEventListener("submit", submitExperiment);
    }

    const notebookForm =
        document.getElementById("notebookForm");

    if (notebookForm) {
        notebookForm.addEventListener("submit", saveNote);
    }

    initializeVPSL();

});


/* =====================================================
   END OF VPSL MAIN JAVASCRIPT
===================================================== */
```
