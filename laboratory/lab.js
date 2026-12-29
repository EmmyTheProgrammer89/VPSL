
/* ============================================
   VPSL - VIRTUAL SCIENCE LABORATORY
   File: laboratory/lab.js
============================================ */

/* ============================================
   1. EXPERIMENT DATABASE
============================================ */

const labExperiments = {
    Physics: [
        {
            title: "Reflection in a Plane Mirror",
            description: "Investigate how light reflects from a plane mirror.",
            apparatus: [
                "Plane Mirror",
                "Ray Box",
                "Protractor",
                "Paper",
                "Ruler"
            ],
            steps: [
                "Select a plane mirror and place it in your workspace.",
                "Add a ray box and a protractor.",
                "Arrange the apparatus to represent a ray of light meeting the mirror.",
                "Set an angle of incidence using the simulation control.",
                "Run the simulation and observe the reflected ray.",
                "Record your observations and conclusion."
            ],
            required: ["Plane Mirror", "Ray Box", "Protractor"],
            simulation: "mirror"
        },
        {
            title: "Convex and Concave Mirrors",
            description: "Explore how curved mirrors form images.",
            apparatus: [
                "Concave Mirror",
                "Convex Mirror",
                "Ray Box",
                "Screen",
                "Object Arrow"
            ],
            steps: [
                "Add a concave mirror to your workspace.",
                "Add a ray box and an object arrow.",
                "Arrange the apparatus to represent light rays from an object.",
                "Run the simulation to observe the image.",
                "Repeat the activity with a convex mirror.",
                "Compare your observations."
            ],
            required: ["Concave Mirror", "Ray Box", "Object Arrow"],
            simulation: "mirrors"
        },
        {
            title: "Simple Electric Circuit",
            description: "Explore how electrical components form a simple circuit.",
            apparatus: [
                "Battery Model",
                "Connecting Wires",
                "Switch",
                "Bulb"
            ],
            steps: [
                "Add a battery model to your workspace.",
                "Add connecting wires, a switch and a bulb.",
                "Arrange the components to represent a circuit.",
                "Connect the battery, wires, switch and bulb.",
                "Use the simulation control to close the switch.",
                "Run the simulation and observe the bulb."
            ],
            required: [
                "Battery Model",
                "Connecting Wires",
                "Switch",
                "Bulb"
            ],
            simulation: "circuit"
        }
    ],

    Chemistry: [
        {
            title: "Acids and Bases",
            description: "Explore the properties of acids and bases using an indicator model.",
            apparatus: [
                "Beaker",
                "Dropper",
                "Indicator Solution",
                "Acid Sample",
                "Base Sample"
            ],
            steps: [
                "Add a beaker to your workspace.",
                "Add an indicator solution and a sample.",
                "Choose whether your sample is acidic or basic.",
                "Run the simulation.",
                "Observe the illustrative indicator colour.",
                "Record your observations."
            ],
            required: ["Beaker", "Indicator Solution"],
            simulation: "acid"
        },
        {
            title: "Separation of Mixtures",
            description: "Learn how mixtures can be separated using physical methods.",
            apparatus: [
                "Beaker",
                "Filter Funnel",
                "Filter Paper",
                "Evaporating Dish",
                "Mixture Sample"
            ],
            steps: [
                "Add a beaker containing a mixture sample.",
                "Add a filter funnel and filter paper.",
                "Arrange the apparatus to represent filtration.",
                "Observe how insoluble particles are separated.",
                "Explore evaporation as another separation method.",
                "Record your observations."
            ],
            required: ["Beaker", "Filter Funnel", "Filter Paper"],
            simulation: "mixture"
        },
        {
            title: "Atomic Structure",
            description: "Explore the basic structure of an atom.",
            apparatus: [
                "Atomic Model",
                "Proton",
                "Neutron",
                "Electron",
                "Periodic Table"
            ],
            steps: [
                "Add an atomic model to your workspace.",
                "Identify the nucleus.",
                "Identify protons and neutrons.",
                "Identify electrons around the nucleus.",
                "Explore the relationship between atomic number and protons.",
                "Record what you learned."
            ],
            required: ["Atomic Model", "Proton", "Neutron", "Electron"],
            simulation: "atom"
        }
    ],

    Biology: [
        {
            title: "Parts of a Plant Cell",
            description: "Identify the main structures found in a plant cell.",
            apparatus: [
                "Plant Cell Model",
                "Microscope",
                "Cell Wall",
                "Nucleus",
                "Chloroplast"
            ],
            steps: [
                "Add a plant cell model to your workspace.",
                "Identify the cell wall.",
                "Locate the nucleus.",
                "Identify the chloroplasts.",
                "Explore the functions of the cell structures.",
                "Record your observations."
            ],
            required: ["Plant Cell Model", "Nucleus", "Chloroplast"],
            simulation: "cell"
        },
        {
            title: "Human Heart Anatomy",
            description: "Explore the chambers and basic blood flow through the human heart.",
            apparatus: [
                "Heart Model",
                "Right Atrium",
                "Left Atrium",
                "Right Ventricle",
                "Left Ventricle"
            ],
            steps: [
                "Add a heart model to your workspace.",
                "Identify the right atrium.",
                "Identify the left atrium.",
                "Identify the right and left ventricles.",
                "Explore the basic pathway of blood through the heart.",
                "Record your observations."
            ],
            required: ["Heart Model", "Right Atrium", "Left Atrium"],
            simulation: "heart"
        },
        {
            title: "Plant Photosynthesis",
            description: "Explore how plants use light energy during photosynthesis.",
            apparatus: [
                "Plant Model",
                "Light Source",
                "Water Sample",
                "Carbon Dioxide Model",
                "Oxygen Model"
            ],
            steps: [
                "Add a plant model to your workspace.",
                "Add a light source.",
                "Identify the water and carbon dioxide inputs.",
                "Run the conceptual simulation.",
                "Observe the products of photosynthesis.",
                "Write the photosynthesis equation."
            ],
            required: ["Plant Model", "Light Source", "Water Sample"],
            simulation: "photosynthesis"
        }
    ]
};


/* ============================================
   2. APPARATUS DATABASE
============================================ */

const labApparatus = {
    "Plane Mirror": {
        icon: "🪞",
        description: "A flat reflecting surface."
    },
    "Ray Box": {
        icon: "🔦",
        description: "A model source of light rays."
    },
    "Protractor": {
        icon: "📐",
        description: "Measures angles."
    },
    "Paper": {
        icon: "📄",
        description: "A surface for recording ray paths."
    },
    "Ruler": {
        icon: "📏",
        description: "Measures distances."
    },
    "Concave Mirror": {
        icon: "🪞",
        description: "A mirror curved inward."
    },
    "Convex Mirror": {
        icon: "🔍",
        description: "A mirror curved outward."
    },
    "Screen": {
        icon: "⬜",
        description: "A surface for observing an image."
    },
    "Object Arrow": {
        icon: "⬆️",
        description: "Represents an object."
    },
    "Battery Model": {
        icon: "🔋",
        description: "Represents an electrical source."
    },
    "Connecting Wires": {
        icon: "〰️",
        description: "Represent electrical connections."
    },
    "Switch": {
        icon: "🔘",
        description: "Opens or closes a circuit."
    },
    "Bulb": {
        icon: "💡",
        description: "Represents an electrical lamp."
    },
    "Beaker": {
        icon: "🧪",
        description: "A container used in laboratory models."
    },
    "Dropper": {
        icon: "💧",
        description: "Transfers small amounts of liquid."
    },
    "Indicator Solution": {
        icon: "🧫",
        description: "A model indicator for acids and bases."
    },
    "Acid Sample": {
        icon: "🧪",
        description: "An illustrative acidic sample."
    },
    "Base Sample": {
        icon: "🧪",
        description: "An illustrative basic sample."
    },
    "Filter Funnel": {
        icon: "🔻",
        description: "A model funnel for filtration."
    },
    "Filter Paper": {
        icon: "📄",
        description: "A model filtering material."
    },
    "Evaporating Dish": {
        icon: "🥣",
        description: "A dish used in evaporation demonstrations."
    },
    "Mixture Sample": {
        icon: "🧫",
        description: "Represents a mixture of substances."
    },
    "Atomic Model": {
        icon: "⚛️",
        description: "Represents an atom."
    },
    "Proton": {
        icon: "🔴",
        description: "A positively charged particle."
    },
    "Neutron": {
        icon: "⚪",
        description: "A particle with no electrical charge."
    },
    "Electron": {
        icon: "🔵",
        description: "A negatively charged particle."
    },
    "Periodic Table": {
        icon: "📊",
        description: "A table of chemical elements."
    },
    "Plant Cell Model": {
        icon: "🧬",
        description: "A model of a plant cell."
    },
    "Microscope": {
        icon: "🔬",
        description: "An instrument for viewing small objects."
    },
    "Cell Wall": {
        icon: "🟩",
        description: "The outer supporting structure of a plant cell."
    },
    "Nucleus": {
        icon: "🟣",
        description: "Contains the cell's genetic material."
    },
    "Chloroplast": {
        icon: "🌿",
        description: "The organelle where photosynthesis occurs."
    },
    "Heart Model": {
        icon: "❤️",
        description: "A model of the human heart."
    },
    "Right Atrium": {
        icon: "🔴",
        description: "One of the heart's upper chambers."
    },
    "Left Atrium": {
        icon: "🔴",
        description: "One of the heart's upper chambers."
    },
    "Right Ventricle": {
        icon: "❤️",
        description: "One of the heart's lower chambers."
    },
    "Left Ventricle": {
        icon: "❤️",
        description: "One of the heart's lower chambers."
    },
    "Plant Model": {
        icon: "🌱",
        description: "Represents a green plant."
    },
    "Light Source": {
        icon: "☀️",
        description: "Represents light energy."
    },
    "Water Sample": {
        icon: "💧",
        description: "Represents water used by plants."
    },
    "Carbon Dioxide Model": {
        icon: "💨",
        description: "Represents carbon dioxide."
    },
    "Oxygen Model": {
        icon: "🫧",
        description: "Represents oxygen."
    }
};


/* ============================================
   3. LABORATORY STATE
============================================ */

let selectedApparatus = [];
let completedSteps = [];
let connections = [];

let connectMode = false;
let firstConnectionItem = null;

let currentExperiment = null;
let currentSubject = "Physics";
let currentAssignmentId = null;
let currentAssignment = null;


/* ============================================
   4. HELPER FUNCTIONS
============================================ */

function labGetData(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : fallback;
    } catch (error) {
        console.error("Could not read laboratory data:", error);
        return fallback;
    }
}

function labSaveData(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (error) {
        console.error("Could not save laboratory data:", error);
        return false;
    }
}

function labEscapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

function labGetElement(id) {
    return document.getElementById(id);
}

function labShowMessage(id, message, type = "success") {
    const element = labGetElement(id);

    if (!element) return;

    element.textContent = message;
    element.className = "lab-message " + type;
}

function getExperimentKey() {
    if (currentAssignmentId) {
        return "assignment-" + currentAssignmentId;
    }

    return currentSubject + "-" +
        (currentExperiment?.title || "default").replace(/\s+/g, "-");
}

function getStudentName() {
    return localStorage.getItem("vpslStudentName") || "Student";
}


/* ============================================
   5. GET CURRENT EXPERIMENT
============================================ */

function getCurrentExperiment() {
    return currentExperiment;
}

function findExperiment(subject, title) {
    const experiments = labExperiments[subject] || [];

    return experiments.find(experiment =>
        experiment.title.toLowerCase() === String(title).toLowerCase()
    );
}


/* ============================================
   6. EXPERIMENT SELECTION AND SEARCH
============================================ */

function renderExperimentList(searchTerm = "") {
    const container = labGetElement("experimentList");

    if (!container) return;

    const experiments = labExperiments[currentSubject] || [];

    const filtered = experiments.filter(experiment =>
        experiment.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (!filtered.length) {
        container.innerHTML = `
            <div class="empty-state">
                No experiments found.
            </div>
        `;
        return;
    }

    container.innerHTML = filtered.map(experiment => `
        <div class="experiment-card ${
            currentExperiment?.title === experiment.title ? "active" : ""
        }"
        data-experiment="${labEscapeHTML(experiment.title)}"
        tabindex="0"
        role="button"
        aria-label="Open ${labEscapeHTML(experiment.title)}">

            <h3>${labEscapeHTML(experiment.title)}</h3>

            <p>${labEscapeHTML(experiment.description)}</p>

        </div>
    `).join("");

    container.querySelectorAll(".experiment-card").forEach(card => {
        const openExperiment = () => {
            const title = card.dataset.experiment;
            const experiment = findExperiment(currentSubject, title);

            if (experiment) {
                loadExperiment(experiment);
            }
        };

        card.addEventListener("click", openExperiment);

        card.addEventListener("keydown", event => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openExperiment();
            }
        });
    });
}


/* ============================================
   7. LOAD EXPERIMENT
============================================ */

function loadExperiment(experiment) {
    if (!experiment) return;

    currentExperiment = experiment;

    selectedApparatus = [];
    completedSteps = [];
    connections = [];

    connectMode = false;
    firstConnectionItem = null;

    const title = labGetElement("experimentTitle");
    const description = labGetElement("experimentDescription");
    const subject = labGetElement("experimentSubject");
    const subjectSelect = labGetElement("subjectSelect");

    if (title) title.textContent = experiment.title;

    if (description) description.textContent = experiment.description;

    if (subject) subject.textContent = currentSubject;

    if (subjectSelect) {
        subjectSelect.value = currentSubject;
        subjectSelect.disabled = Boolean(currentAssignmentId);
    }

    renderExperimentList(
        labGetElement("experimentSearch")?.value || ""
    );

    renderApparatusLibrary();
    renderProcedure();
    renderWorkspace();
    renderSimulationControls();

    const results = labGetElement("simulationResults");

    if (results) {
        results.innerHTML = `
            <p>Your experiment results will appear here.</p>
        `;
    }

    const instructions = labGetElement("simulationInstructions");

    if (instructions) {
        instructions.textContent =
            "Arrange and connect your apparatus, then run the simulation.";
    }

    const observations = labGetElement("observations");
    const conclusion = labGetElement("conclusion");

    if (observations) observations.value = "";
    if (conclusion) conclusion.value = "";

    updateProgress();

    restoreLabProgress();
}


/* ============================================
   8. APPARATUS LIBRARY
============================================ */

function renderApparatusLibrary() {
    const container = labGetElement("apparatusLibrary");

    if (!container || !currentExperiment) return;

    container.innerHTML = currentExperiment.apparatus.map(name => {
        const item = labApparatus[name] || {
            icon: "🔬",
            description: "Laboratory equipment."
        };

        return `
            <div class="apparatus-item"
                data-apparatus="${labEscapeHTML(name)}"
                tabindex="0"
                role="button"
                aria-label="Add ${labEscapeHTML(name)}">

                <div class="apparatus-icon">${item.icon}</div>

                <div>
                    <h3>${labEscapeHTML(name)}</h3>
                    <p>${labEscapeHTML(item.description)}</p>
                </div>
            </div>
        `;
    }).join("");

    container.querySelectorAll(".apparatus-item").forEach(item => {
        const add = () => addApparatus(item.dataset.apparatus);

        item.addEventListener("click", add);

        item.addEventListener("keydown", event => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                add();
            }
        });
    });
}


/* ============================================
   9. ADD APPARATUS
============================================ */

function addApparatus(name, savedPosition = null) {
    if (!currentExperiment) {
        labShowMessage(
            "workspaceMessage",
            "Please select an experiment first.",
            "error"
        );
        return;
    }

    const existing = selectedApparatus.filter(item => item.name === name).length;

    if (existing >= 1) {
        labShowMessage(
            "workspaceMessage",
            name + " is already in your workspace.",
            "error"
        );
        return;
    }

    const item = {
        id: "apparatus-" + Date.now() + "-" +
            Math.random().toString(36).slice(2, 8),
        name,
        x: savedPosition?.x ?? 15 + (selectedApparatus.length % 4) * 125,
        y: savedPosition?.y ?? 15 + Math.floor(selectedApparatus.length / 4) * 125
    };

    selectedApparatus.push(item);

    renderWorkspace();

    labShowMessage(
        "workspaceMessage",
        name + " added to your workspace.",
        "success"
    );
}


/* ============================================
   10. RENDER WORKSPACE
============================================ */

function renderWorkspace() {
    const workspace = labGetElement("virtualWorkspace");

    if (!workspace) return;

    workspace.innerHTML = "";

    if (!selectedApparatus.length) {
        workspace.innerHTML = `
            <div class="workspace-empty">
                <span>＋</span>
                <p>Your workspace is empty.</p>
                <small>Select apparatus from the library.</small>
            </div>
        `;
        return;
    }

    const svg = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "svg"
    );

    svg.setAttribute("class", "connection-layer");
    svg.setAttribute("aria-hidden", "true");

    workspace.appendChild(svg);

    selectedApparatus.forEach(item => {
        const details = labApparatus[item.name] || {
            icon: "🔬"
        };

        const element = document.createElement("div");

        element.className = "workspace-item";
        element.dataset.id = item.id;

        element.style.left = item.x + "px";
        element.style.top = item.y + "px";

        element.innerHTML = `
            <div class="apparatus-icon">${details.icon}</div>

            <h4>${labEscapeHTML(item.name)}</h4>

            <button type="button" class="remove-apparatus">
                Remove
            </button>
        `;

        element.addEventListener("pointerdown", event => {
            if (event.target.closest("button")) return;

            if (connectMode) {
                selectConnectionItem(item.id);
                return;
            }

            startDragging(event, item.id, element);
        });

        element.querySelector(".remove-apparatus")
            .addEventListener("click", () => {
                removeApparatus(item.id);
            });

        workspace.appendChild(element);
    });

    drawConnections();
}


/* ============================================
   11. DRAG APPARATUS
============================================ */

function startDragging(event, itemId, element) {
    event.preventDefault();

    const workspace = labGetElement("virtualWorkspace");
    const item = selectedApparatus.find(value => value.id === itemId);

    if (!workspace || !item) return;

    const startX = event.clientX;
    const startY = event.clientY;

    const initialX = item.x;
    const initialY = item.y;

    element.setPointerCapture(event.pointerId);

    function move(pointerEvent) {
        const maxX = Math.max(
            0,
            workspace.clientWidth - element.offsetWidth
        );

        const maxY = Math.max(
            0,
            workspace.clientHeight - element.offsetHeight
        );

        item.x = Math.max(
            0,
            Math.min(maxX, initialX + pointerEvent.clientX - startX)
        );

        item.y = Math.max(
            0,
            Math.min(maxY, initialY + pointerEvent.clientY - startY)
        );

        element.style.left = item.x + "px";
        element.style.top = item.y + "px";

        drawConnections();
    }

    function stop() {
        element.removeEventListener("pointermove", move);
        element.removeEventListener("pointerup", stop);
        element.removeEventListener("pointercancel", stop);
    }

    element.addEventListener("pointermove", move);
    element.addEventListener("pointerup", stop);
    element.addEventListener("pointercancel", stop);
}


/* ============================================
   12. REMOVE APPARATUS
============================================ */

function removeApparatus(itemId) {
    selectedApparatus = selectedApparatus.filter(
        item => item.id !== itemId
    );

    connections = connections.filter(connection =>
        connection.from !== itemId && connection.to !== itemId
    );

    if (firstConnectionItem === itemId) {
        firstConnectionItem = null;
    }

    renderWorkspace();

    labShowMessage(
        "workspaceMessage",
        "Apparatus removed.",
        "success"
    );
}


/* ============================================
   13. CLEAR WORKSPACE
============================================ */

function clearWorkspace() {
    selectedApparatus = [];
    connections = [];

    firstConnectionItem = null;
    connectMode = false;

    const button = labGetElement("connectModeBtn");

    if (button) button.classList.remove("active");

    renderWorkspace();

    labShowMessage(
        "workspaceMessage",
        "Workspace cleared.",
        "success"
    );
}


/* ============================================
   14. CONNECTION MODE
============================================ */

function toggleConnectionMode() {
    if (!selectedApparatus.length) {
        labShowMessage(
            "workspaceMessage",
            "Add apparatus before connecting equipment.",
            "error"
        );
        return;
    }

    connectMode = !connectMode;
    firstConnectionItem = null;

    const button = labGetElement("connectModeBtn");

    if (button) {
        button.classList.toggle("active", connectMode);
        button.textContent = connectMode
            ? "Cancel Connection"
            : "Connect Apparatus";
    }

    labShowMessage(
        "workspaceMessage",
        connectMode
            ? "Select the first apparatus, then select the second."
            : "Connection mode closed.",
        "success"
    );
}


/* ============================================
   15. SELECT CONNECTION ITEMS
============================================ */

function selectConnectionItem(itemId) {
    if (!connectMode) return;

    if (!firstConnectionItem) {
        firstConnectionItem = itemId;

        highlightSelectedConnection();

        labShowMessage(
            "workspaceMessage",
            "First apparatus selected. Now select another apparatus.",
            "success"
        );

        return;
    }

    if (firstConnectionItem === itemId) {
        firstConnectionItem = null;
        highlightSelectedConnection();
        return;
    }

    const exists = connections.some(connection =>
        (connection.from === firstConnectionItem &&
         connection.to === itemId) ||
        (connection.from === itemId &&
         connection.to === firstConnectionItem)
    );

    if (exists) {
        labShowMessage(
            "workspaceMessage",
            "These apparatus are already connected.",
            "error"
        );

        firstConnectionItem = null;
        highlightSelectedConnection();
        return;
    }

    connections.push({
        from: firstConnectionItem,
        to: itemId
    });

    firstConnectionItem = null;

    highlightSelectedConnection();
    drawConnections();

    labShowMessage(
        "workspaceMessage",
        "Apparatus connection added.",
        "success"
    );
}

function highlightSelectedConnection() {
    document.querySelectorAll(".workspace-item").forEach(element => {
        element.classList.toggle(
            "selected-apparatus",
            element.dataset.id === firstConnectionItem
        );
    });
}


/* ============================================
   16. DRAW CONNECTION LINES
============================================ */

function drawConnections() {
    const workspace = labGetElement("virtualWorkspace");

    if (!workspace) return;

    let svg = workspace.querySelector(".connection-layer");

    if (!svg) {
        svg = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "svg"
        );

        svg.setAttribute("class", "connection-layer");
        workspace.prepend(svg);
    }

    svg.innerHTML = "";

    connections.forEach(connection => {
        const first = selectedApparatus.find(
            item => item.id === connection.from
        );

        const second = selectedApparatus.find(
            item => item.id === connection.to
        );

        if (!first || !second) return;

        const firstElement = workspace.querySelector(
            `[data-id="${first.id}"]`
        );

        const secondElement = workspace.querySelector(
            `[data-id="${second.id}"]`
        );

        if (!firstElement || !secondElement) return;

        const x1 = first.x + firstElement.offsetWidth / 2;
        const y1 = first.y + firstElement.offsetHeight / 2;

        const x2 = second.x + secondElement.offsetWidth / 2;
        const y2 = second.y + secondElement.offsetHeight / 2;

        const line = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "line"
        );

        line.setAttribute("x1", x1);
        line.setAttribute("y1", y1);
        line.setAttribute("x2", x2);
        line.setAttribute("y2", y2);
        line.setAttribute("class", "connection-line");

        svg.appendChild(line);
    });
}


/* ============================================
   17. CHECK APPARATUS CONNECTIONS
============================================ */

function apparatusConnected(requiredNames) {
    const items = selectedApparatus.filter(item =>
        requiredNames.includes(item.name)
    );

    if (items.length < requiredNames.length) return false;

    const start = items[0].id;
    const visited = new Set([start]);
    const queue = [start];

    while (queue.length) {
        const current = queue.shift();

        connections.forEach(connection => {
            let neighbour = null;

            if (connection.from === current) {
                neighbour = connection.to;
            } else if (connection.to === current) {
                neighbour = connection.from;
            }

            if (neighbour && !visited.has(neighbour)) {
                visited.add(neighbour);
                queue.push(neighbour);
            }
        });
    }

    return items.every(item => visited.has(item.id));
}


/* ============================================
   18. EXPERIMENT PROCEDURE
============================================ */

function renderProcedure() {
    const container = labGetElement("experimentProcedure");

    if (!container || !currentExperiment) return;

    container.innerHTML = currentExperiment.steps.map((step, index) => `
        <div class="procedure-step ${
            completedSteps.includes(index) ? "completed" : ""
        }">

            <input
                type="checkbox"
                id="lab-step-${index}"
                data-step="${index}"
                ${completedSteps.includes(index) ? "checked" : ""}
            >

            <label for="lab-step-${index}">
                ${index + 1}. ${labEscapeHTML(step)}
            </label>

        </div>
    `).join("");

    container.querySelectorAll("[data-step]").forEach(checkbox => {
        checkbox.addEventListener("change", () => {
            const index = Number(checkbox.dataset.step);

            if (checkbox.checked) {
                if (!completedSteps.includes(index)) {
                    completedSteps.push(index);
                }
            } else {
                completedSteps = completedSteps.filter(
                    step => step !== index
                );
            }

            renderProcedure();
            updateProgress();
        });
    });
}


/* ============================================
   19. UPDATE PROGRESS
============================================ */

function updateProgress() {
    const total = currentExperiment?.steps.length || 0;

    const percentage = total
        ? Math.round((completedSteps.length / total) * 100)
        : 0;

    const text = labGetElement("progressText");
    const bar = labGetElement("progressBar");

    if (text) text.textContent = percentage + "%";

    if (bar) bar.style.width = percentage + "%";
}


/* ============================================
   20. SIMULATION CONTROLS
============================================ */

function renderSimulationControls() {
    const container = labGetElement("simulationControls");

    if (!container || !currentExperiment) return;

    switch (currentExperiment.simulation) {

        case "mirror":
            container.innerHTML = `
                <label>
                    Angle of incidence (degrees)
                    <input
                        type="number"
                        id="mirrorAngle"
                        min="0"
                        max="89"
                        value="30"
                    >
                </label>
            `;
            break;

        case "mirrors":
            container.innerHTML = `
                <label>
                    Select mirror
                    <select id="curvedMirrorType">
                        <option value="concave">Concave mirror</option>
                        <option value="convex">Convex mirror</option>
                    </select>
                </label>
            `;
            break;

        case "circuit":
            container.innerHTML = `
                <label>
                    Switch
                    <select id="switchState">
                        <option value="open">Open</option>
                        <option value="closed">Closed</option>
                    </select>
                </label>
                <p>Use the apparatus connections to complete the model circuit.</p>
            `;
            break;

        case "acid":
            container.innerHTML = `
                <label>
                    Sample type
                    <select id="sampleType">
                        <option value="acid">Acidic sample</option>
                        <option value="base">Basic sample</option>
                        <option value="neutral">Neutral sample</option>
                    </select>
                </label>

                <p>
                    This is an illustrative indicator model.
                    Real indicator colours depend on the indicator used.
                </p>
            `;
            break;

        case "mixture":
            container.innerHTML = `
                <label>
                    Separation method
                    <select id="separationMethod">
                        <option value="filtration">Filtration</option>
                        <option value="evaporation">Evaporation</option>
                    </select>
                </label>
            `;
            break;

        case "atom":
            container.innerHTML = `
                <label>
                    Choose an element
                    <select id="atomElement">
                        <option value="hydrogen">Hydrogen</option>
                        <option value="helium">Helium</option>
                        <option value="carbon">Carbon</option>
                        <option value="oxygen">Oxygen</option>
                    </select>
                </label>
            `;
            break;

        default:
            container.innerHTML = `
                <p>
                    Arrange the model apparatus and run the simulation
                    to explore this topic.
                </p>
            `;
    }
}


/* ============================================
   21. RUN SIMULATION
============================================ */

function runSimulation() {
    if (!currentExperiment) {
        labShowMessage(
            "workspaceMessage",
            "Select an experiment first.",
            "error"
        );
        return;
    }

    const results = labGetElement("simulationResults");

    if (!results) return;

    const required = currentExperiment.required || [];

    const missing = required.filter(name =>
        !selectedApparatus.some(item => item.name === name)
    );

    if (missing.length) {
        results.innerHTML = `
            <h4>Apparatus missing</h4>
            <p>Please add: ${missing.map(labEscapeHTML).join(", ")}</p>
        `;
        return;
    }

    switch (currentExperiment.simulation) {

        /* PLANE MIRROR */

        case "mirror": {
            const angle = Number(
                labGetElement("mirrorAngle")?.value
            );

            if (!Number.isFinite(angle) || angle < 0 || angle > 89) {
                results.innerHTML = `
                    <p>Please enter an angle between 0 and 89 degrees.</p>
                `;
                return;
            }

            results.innerHTML = `
                <h4>Plane Mirror Simulation</h4>
                <p>Angle of incidence: <strong>${angle}°</strong></p>
                <p>Angle of reflection: <strong>${angle}°</strong></p>
                <p>
                    According to the law of reflection, the angle of
                    incidence equals the angle of reflection.
                </p>
            `;
            break;
        }

        /* CURVED MIRRORS */

        case "mirrors": {
            const type = labGetElement("curvedMirrorType")?.value;

            results.innerHTML = type === "concave"
                ? `
                    <h4>Concave Mirror</h4>
                    <p>
                        A concave mirror can form real or virtual images,
                        depending on the position of the object.
                    </p>
                `
                : `
                    <h4>Convex Mirror</h4>
                    <p>
                        A convex mirror forms an upright, virtual and
                        diminished image for a real object.
                    </p>
                `;
            break;
        }

        /* ELECTRIC CIRCUIT */

        case "circuit": {
            if (!apparatusConnected(required)) {
                results.innerHTML = `
                    <h4>Circuit not connected</h4>
                    <p>
                        Use Connect Apparatus and connect the battery,
                        wires, switch and bulb into one connected model.
                    </p>
                `;
                return;
            }

            const state = labGetElement("switchState")?.value;

            results.innerHTML = state === "closed"
                ? `
                    <h4>Simulation Result: Bulb ON 💡</h4>
                    <p>
                        In this simplified model, the closed switch
                        completes the circuit and allows current to flow.
                    </p>
                    <p>
                        Remember: a complete conducting path is needed
                        for current to flow.
                    </p>
                `
                : `
                    <h4>Simulation Result: Bulb OFF</h4>
                    <p>
                        The switch is open, so the model circuit is
                        incomplete and current does not flow.
                    </p>
                `;
            break;
        }

        /* ACIDS AND BASES */

        case "acid": {
            const sample = labGetElement("sampleType")?.value;

            const descriptions = {
                acid: "The model indicator shows an acidic response.",
                base: "The model indicator shows a basic response.",
                neutral: "The model indicator shows a neutral response."
            };

            results.innerHTML = `
                <h4>Indicator Simulation</h4>
                <p>${descriptions[sample]}</p>
                <p>
                    Indicators change colour depending on the chemical
                    conditions. The exact colour depends on the indicator.
                </p>
            `;
            break;
        }

        /* SEPARATION OF MIXTURES */

        case "mixture": {
            const method = labGetElement("separationMethod")?.value;

            results.innerHTML = method === "filtration"
                ? `
                    <h4>Filtration</h4>
                    <p>
                        Filtration separates an insoluble solid from
                        a liquid using a filter.
                    </p>
                    <p>
                        The liquid passes through the filter while
                        insoluble particles are retained.
                    </p>
                `
                : `
                    <h4>Evaporation</h4>
                    <p>
                        Evaporation can separate a dissolved solid
                        from a solution by removing the solvent.
                    </p>
                `;
            break;
        }

        /* ATOMIC STRUCTURE */

        case "atom": {
            const elements = {
                hydrogen: {
                    name: "Hydrogen",
                    protons: 1,
                    electrons: 1
                },
                helium: {
                    name: "Helium",
                    protons: 2,
                    electrons: 2
                },
                carbon: {
                    name: "Carbon",
                    protons: 6,
                    electrons: 6
                },
                oxygen: {
                    name: "Oxygen",
                    protons: 8,
                    electrons: 8
                }
            };

            const atom = elements[
                labGetElement("atomElement")?.value
            ];

            results.innerHTML = `
                <h4>${atom.name} Atom</h4>
                <p>Number of protons: ${atom.protons}</p>
                <p>Number of electrons: ${atom.electrons}</p>
                <p>
                    A neutral atom has equal numbers of protons
                    and electrons.
                </p>
            `;
            break;
        }

        /* PLANT CELL */

        case "cell":
            results.innerHTML = `
                <h4>Plant Cell Model</h4>
                <p>
                    The cell wall provides support and protection.
                </p>
                <p>
                    The nucleus contains genetic material and helps
                    control cell activities.
                </p>
                <p>
                    Chloroplasts contain chlorophyll and are the
                    main sites of photosynthesis.
                </p>
            `;
            break;

        /* HEART */

        case "heart":
            results.innerHTML = `
                <h4>Human Heart Anatomy</h4>
                <p>
                    The heart has four chambers: the right atrium,
                    left atrium, right ventricle and left ventricle.
                </p>
                <p>
                    The right side sends blood to the lungs.
                    The left side sends oxygenated blood to the body.
                </p>
                <p>
                    Valves help keep blood flowing in the correct direction.
                </p>
            `;
            break;

        /* PHOTOSYNTHESIS */

        case "photosynthesis":
            results.innerHTML = `
                <h4>Photosynthesis Simulation</h4>
                <p>
                    Plants use light energy to make glucose from
                    carbon dioxide and water.
                </p>
                <p>
                    Oxygen is released during the process.
                </p>
                <p>
                    <strong>Word equation:</strong>
                    Carbon dioxide + Water → Glucose + Oxygen
                </p>
                <p>
                    Light energy and chlorophyll are required.
                </p>
            `;
            break;

        default:
            results.innerHTML = `
                <h4>Simulation Complete</h4>
                <p>
                    Explore the apparatus and use your observations
                    to explain the scientific concept.
                </p>
            `;
    }

    labShowMessage(
        "workspaceMessage",
        "Simulation completed. Review your results.",
        "success"
    );
}


/* ============================================
   22. SAVE LABORATORY PROGRESS
============================================ */

function saveLabProgress() {
    if (!currentExperiment) {
        labShowMessage(
            "workspaceMessage",
            "Select an experiment before saving.",
            "error"
        );
        return;
    }

    const progress = {
        subject: currentSubject,
        title: currentExperiment.title,
        apparatus: selectedApparatus,
        connections,
        completedSteps,
        observations: labGetElement("observations")?.value || "",
        conclusion: labGetElement("conclusion")?.value || "",
        savedAt: new Date().toISOString()
    };

    const saved = labSaveData(
        "vpslLabProgress_" + getExperimentKey(),
        progress
    );

    labShowMessage(
        "workspaceMessage",
        saved
            ? "Your experiment progress has been saved on this device."
            : "Could not save progress. Check your browser storage.",
        saved ? "success" : "error"
    );
}


/* ============================================
   23. RESTORE LABORATORY PROGRESS
============================================ */

function restoreLabProgress() {
    if (!currentExperiment) return;

    const progress = labGetData(
        "vpslLabProgress_" + getExperimentKey(),
        null
    );

    if (!progress) return;

    if (progress.title !== currentExperiment.title) return;

    selectedApparatus = Array.isArray(progress.apparatus)
        ? progress.apparatus
        : [];

    connections = Array.isArray(progress.connections)
        ? progress.connections
        : [];

    completedSteps = Array.isArray(progress.completedSteps)
        ? progress.completedSteps
        : [];

    const observations = labGetElement("observations");
    const conclusion = labGetElement("conclusion");

    if (observations) observations.value = progress.observations || "";
    if (conclusion) conclusion.value = progress.conclusion || "";

    renderWorkspace();
    renderProcedure();
    updateProgress();
}


/* ============================================
   24. RESET LABORATORY
============================================ */

function resetLaboratory() {
    selectedApparatus = [];
    connections = [];
    completedSteps = [];

    firstConnectionItem = null;
    connectMode = false;

    localStorage.removeItem(
        "vpslLabProgress_" + getExperimentKey()
    );

    const observations = labGetElement("observations");
    const conclusion = labGetElement("conclusion");

    if (observations) observations.value = "";
    if (conclusion) conclusion.value = "";

    const button = labGetElement("connectModeBtn");

    if (button) {
        button.classList.remove("active");
        button.textContent = "Connect Apparatus";
    }

    renderWorkspace();
    renderProcedure();
    updateProgress();
    renderSimulationControls();

    const results = labGetElement("simulationResults");

    if (results) {
        results.innerHTML = `
            <p>Your experiment results will appear here.</p>
        `;
    }

    labShowMessage(
        "workspaceMessage",
        "Laboratory has been reset.",
        "success"
    );
}


/* ============================================
   25. SUBMIT EXPERIMENT
============================================ */

function submitExperiment() {
    if (!currentExperiment) {
        labShowMessage(
            "submissionMessage",
            "Please select an experiment first.",
            "error"
        );
        return;
    }

    const observations = labGetElement("observations")?.value.trim();
    const conclusion = labGetElement("conclusion")?.value.trim();

    if (!observations || !conclusion) {
        labShowMessage(
            "submissionMessage",
            "Please complete both observations and conclusion.",
            "error"
        );
        return;
    }

    const submissions = labGetData("vpslSubmissions", []);

    const submission = {
        id: "SUB-" + Date.now(),
        studentName: getStudentName(),
        assignmentId: currentAssignmentId,
        assignmentTitle: currentExperiment.title,
        subject: currentSubject,
        observations,
        conclusion,
        apparatus: selectedApparatus.map(item => item.name),
        completedSteps: completedSteps.length,
        totalSteps: currentExperiment.steps.length,
        submittedAt: new Date().toISOString(),
        status: "Pending",
        marks: null,
        feedback: ""
    };

    submissions.push(submission);

    const saved = labSaveData("vpslSubmissions", submissions);

    if (!saved) {
        labShowMessage(
            "submissionMessage",
            "Submission could not be saved on this device.",
            "error"
        );
        return;
    }

    labShowMessage(
        "submissionMessage",
        "Experiment submitted successfully! Your teacher can review it on this device.",
        "success"
    );
}


/* ============================================
   26. LOAD ASSIGNED EXPERIMENT
============================================ */

function loadAssignedExperiment() {
    const params = new URLSearchParams(window.location.search);

    currentAssignmentId = params.get("assignmentId");

    if (!currentAssignmentId) return false;

    const assignments = labGetData("vpslAssignments", []);

    currentAssignment = assignments.find(assignment =>
        String(assignment.id) === String(currentAssignmentId)
    );

    if (!currentAssignment) {
        labShowMessage(
            "workspaceMessage",
            "The assigned experiment could not be found in this browser.",
            "error"
        );
        return false;
    }

    currentSubject = currentAssignment.subject || "Physics";

    if (!labExperiments[currentSubject]) {
        currentSubject = "Physics";
    }

    const matching = findExperiment(
        currentSubject,
        currentAssignment.title
    );

    if (matching) {
        loadExperiment(matching);
    } else {
        const instructions = currentAssignment.instructions ||
            "Follow the instructions provided by your teacher.";

        loadExperiment({
            title: currentAssignment.title,
            description: instructions,
            apparatus: [],
            steps: [
                "Read the experiment instructions.",
                "Plan how you will investigate the topic.",
                "Record your observations.",
                "Write your conclusion."
            ],
            required: [],
            simulation: "general"
        });
    }

    return true;
}


/* ============================================
   27. SUBJECT SELECTION
============================================ */

function changeLabSubject(subject) {
    if (!labExperiments[subject]) return;

    currentSubject = subject;
    currentExperiment = null;

    selectedApparatus = [];
    completedSteps = [];
    connections = [];

    const title = labGetElement("experimentTitle");
    const description = labGetElement("experimentDescription");
    const badge = labGetElement("experimentSubject");

    if (title) title.textContent = "Select an Experiment";

    if (description) {
        description.textContent =
            "Choose an experiment to begin learning.";
    }

    if (badge) badge.textContent = subject;

    renderExperimentList();
    renderApparatusLibrary();

    const procedure = labGetElement("experimentProcedure");

    if (procedure) {
        procedure.innerHTML = `
            <div class="empty-state">
                Select an experiment to see its procedure.
            </div>
        `;
    }

    renderWorkspace();
    renderSimulationControls();
    updateProgress();
}


/* ============================================
   28. INITIALIZE LABORATORY
============================================ */

function initializeLaboratory() {
    const subjectSelect = labGetElement("subjectSelect");
    const search = labGetElement("experimentSearch");

    const connectButton = labGetElement("connectModeBtn");
    const runButton = labGetElement("runSimulationBtn");
    const saveButton = labGetElement("saveProgressBtn");
    const clearButton = labGetElement("clearWorkspaceBtn");
    const submitButton = labGetElement("submitExperimentBtn");

    if (subjectSelect) {
        subjectSelect.addEventListener("change", () => {
            changeLabSubject(subjectSelect.value);
        });
    }

    if (search) {
        search.addEventListener("input", () => {
            renderExperimentList(search.value);
        });
    }

    if (connectButton) {
        connectButton.addEventListener("click", toggleConnectionMode);
    }

    if (runButton) {
        runButton.addEventListener("click", runSimulation);
    }

    if (saveButton) {
        saveButton.addEventListener("click", saveLabProgress);
    }

    if (clearButton) {
        clearButton.addEventListener("click", () => {
            const confirmed = confirm(
                "Are you sure you want to clear your laboratory workspace?"
            );

            if (confirmed) resetLaboratory();
        });
    }

    if (submitButton) {
        submitButton.addEventListener("click", submitExperiment);
    }

    const assignmentLoaded = loadAssignedExperiment();

    if (!assignmentLoaded) {
        const params = new URLSearchParams(window.location.search);
        const subject = params.get("subject");
        const title = params.get("title");

        if (subject && labExperiments[subject]) {
            currentSubject = subject;
        }

        if (title) {
            const experiment = findExperiment(currentSubject, title);

            if (experiment) {
                loadExperiment(experiment);
                return;
            }
        }

        renderExperimentList();

        const firstExperiment = labExperiments[currentSubject]?.[0];

        if (firstExperiment) {
            loadExperiment(firstExperiment);
        }
    }
}


/* ============================================
   29. START LABORATORY
============================================ */

document.addEventListener(
    "DOMContentLoaded",
    initializeLaboratory
);
