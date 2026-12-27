(function () {
  const STORAGE_KEY = "os-learning-unit-order";
  const app = document.querySelector("#app");
  const homeTemplate = document.querySelector("#home-template");
  const topicTemplate = document.querySelector("#topic-template");
  const stackedLayout = window.matchMedia("(max-width: 860px)");
  const openSidebarUnits = new Set();

  function getUnits() {
    const savedOrder = readSavedOrder();
    const units = [...window.OS_UNITS]
      .sort((a, b) => a.order - b.order)
      .map((unit) => ({
        ...unit,
        topics: [...unit.topics].sort((a, b) => a.order - b.order)
      }));

    if (!savedOrder.units.length) {
      return units;
    }

    const byId = new Map(units.map((unit) => [unit.id, unit]));
    const arranged = savedOrder.units.map((id) => byId.get(id)).filter(Boolean);
    const remaining = units.filter((unit) => !savedOrder.units.includes(unit.id));

    return [...arranged, ...remaining].map((unit) => {
      const topicOrder = savedOrder.topicsByUnit[unit.id] || [];
      if (!topicOrder.length) return unit;

      const topicsById = new Map(unit.topics.map((topic) => [topic.id, topic]));
      const arrangedTopics = topicOrder.map((id) => topicsById.get(id)).filter(Boolean);
      const missingTopics = unit.topics.filter((topic) => !topicOrder.includes(topic.id));
      const mergedTopics = [...arrangedTopics];

      missingTopics.forEach((topic) => {
        const insertAt = mergedTopics.findIndex((entry) => topic.order < entry.order);
        if (insertAt === -1) {
          mergedTopics.push(topic);
          return;
        }
        mergedTopics.splice(insertAt, 0, topic);
      });

      return { ...unit, topics: mergedTopics };
    });
  }

  function getTopicsWithUnits() {
    return getUnits().flatMap((unit) => unit.topics.map((topic) => ({ ...topic, unit })));
  }

  function readSavedOrder() {
    const fallback = { units: [], topicsByUnit: {} };
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (!saved || !Array.isArray(saved.units)) return fallback;
      return { units: saved.units, topicsByUnit: saved.topicsByUnit || {} };
    } catch {
      return fallback;
    }
  }

  function saveOrder(units) {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        units: units.map((unit) => unit.id),
        topicsByUnit: Object.fromEntries(units.map((unit) => [unit.id, unit.topics.map((topic) => topic.id)]))
      })
    );
  }

  function renderHome() {
    app.replaceChildren(homeTemplate.content.cloneNode(true));
    renderUnitList();
    document.querySelector("[data-reset-order]").addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEY);
      renderUnitList();
    });
  }

  function renderUnitList() {
    const list = document.querySelector("#topic-list");
    const units = getUnits();
    list.replaceChildren();

    units.forEach((unit, unitIndex) => {
      const unitFolder = document.createElement("section");
      unitFolder.className = "unit-folder is-collapsed";
      const nestedListId = `unit-topics-${unit.id}`;
      unitFolder.innerHTML = `
        <div class="unit-header">
          <div class="unit-number">${String(unitIndex + 1).padStart(2, "0")}</div>
          <div class="unit-main">
            <div class="topic-meta">
              <span>上一層資料夾</span>
              <span>${unit.topics.length} 個主題</span>
            </div>
            <h3>${unit.title}</h3>
            <p>${unit.summary}</p>
          </div>
          <div class="unit-actions">
            <button type="button" data-unit-toggle aria-expanded="false" aria-controls="${nestedListId}" title="展開主題">⌄</button>
            <button type="button" data-unit-move="up" title="上移單元" ${unitIndex === 0 ? "disabled" : ""}>↑</button>
            <button type="button" data-unit-move="down" title="下移單元" ${
              unitIndex === units.length - 1 ? "disabled" : ""
            }>↓</button>
          </div>
        </div>
        <div class="topic-list nested-topic-list" id="${nestedListId}" hidden></div>
      `;

      unitFolder.querySelector("[data-unit-toggle]").addEventListener("click", () => toggleUnit(unitFolder));
      unitFolder.querySelector('[data-unit-move="up"]').addEventListener("click", () => moveUnit(unitIndex, -1));
      unitFolder.querySelector('[data-unit-move="down"]').addEventListener("click", () => moveUnit(unitIndex, 1));

      const nestedList = unitFolder.querySelector(".nested-topic-list");
      if (!unit.topics.length) {
        const emptyNote = document.createElement("p");
        emptyNote.className = "empty-note";
        emptyNote.textContent = "這個單元還沒有主題，之後會陸續新增。";
        nestedList.appendChild(emptyNote);
      }
      unit.topics.forEach((topic, topicIndex) => {
        nestedList.appendChild(createTopicCard(unit, topic, unitIndex, topicIndex));
      });

      list.appendChild(unitFolder);
    });
  }

  function toggleUnit(unitFolder) {
    const toggleButton = unitFolder.querySelector("[data-unit-toggle]");
    const nestedList = unitFolder.querySelector(".nested-topic-list");
    const isExpanded = toggleButton.getAttribute("aria-expanded") === "true";

    toggleButton.setAttribute("aria-expanded", String(!isExpanded));
    toggleButton.textContent = isExpanded ? "⌄" : "⌃";
    toggleButton.title = isExpanded ? "展開主題" : "收合主題";
    nestedList.hidden = isExpanded;
    unitFolder.classList.toggle("is-collapsed", isExpanded);
  }

  function createTopicCard(unit, topic, unitIndex, topicIndex) {
    const item = document.createElement("article");
    item.className = "topic-card nested-topic-card";
    item.innerHTML = `
      <div class="topic-order">${String(topicIndex + 1).padStart(2, "0")}</div>
      <div class="topic-main">
        <div class="topic-meta">
          <span>${unit.title}</span>
          <span>${topic.category}</span>
          <span>${topic.estimatedMinutes} 分鐘</span>
          <span>${topic.status}</span>
        </div>
        <h3>${topic.title}</h3>
        <p>${topic.summary}</p>
        <div class="tag-row">
          ${topic.tags.map((tag) => `<span>${tag}</span>`).join("")}
        </div>
      </div>
      <div class="topic-actions">
        <button type="button" data-topic-move="up" title="上移主題" ${topicIndex === 0 ? "disabled" : ""}>↑</button>
        <button type="button" data-topic-move="down" title="下移主題" ${
          topicIndex === unit.topics.length - 1 ? "disabled" : ""
        }>↓</button>
        <a class="primary-button" href="#topic/${topic.id}">閱讀</a>
      </div>
    `;

    item.querySelector('[data-topic-move="up"]').addEventListener("click", () => moveTopic(unitIndex, topicIndex, -1));
    item.querySelector('[data-topic-move="down"]').addEventListener("click", () => moveTopic(unitIndex, topicIndex, 1));
    return item;
  }

  function moveUnit(index, offset) {
    const units = getUnits();
    const nextIndex = index + offset;
    if (nextIndex < 0 || nextIndex >= units.length) return;
    const [unit] = units.splice(index, 1);
    units.splice(nextIndex, 0, unit);
    saveOrder(units);
    renderUnitList();
  }

  function moveTopic(unitIndex, topicIndex, offset) {
    const units = getUnits();
    const topics = units[unitIndex].topics;
    const nextIndex = topicIndex + offset;
    if (nextIndex < 0 || nextIndex >= topics.length) return;
    const [topic] = topics.splice(topicIndex, 1);
    topics.splice(nextIndex, 0, topic);
    saveOrder(units);
    renderUnitList();
  }

  function renderTopic(topicId) {
    const topics = getTopicsWithUnits();
    const topic = topics.find((entry) => entry.id === topicId) || topics[0];
    const codeAndSim = renderCodeAndSim(topic);
    const sidebarScrollTop = document.querySelector("#sidebar-topics")?.scrollTop || 0;
    app.replaceChildren(topicTemplate.content.cloneNode(true));

    renderSidebar(topic, sidebarScrollTop);

    document.querySelector("#topic-content").innerHTML = `
      <div class="topic-header">
        <p class="eyebrow">${topic.unit.title} / ${topic.category}</p>
        <h1>${topic.title}</h1>
        <p>${topic.summary}</p>
      </div>

      <div class="learning-grid">
        <section class="learning-block">
          <h2>學習目標</h2>
          <ul class="check-list">
            ${topic.objectives.map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </section>
        ${renderVisualBlock(topic)}
      </div>

      <section class="section-band inner-band">
        <div class="section-heading">
          <div>
            <p class="eyebrow">Concept</p>
            <h2>觀念整理</h2>
          </div>
        </div>
        <div class="concept-list">
          ${topic.sections
            .map(
              (section) => `
                <article class="${section.table ? "is-wide" : ""}">
                  <h3>${section.heading}</h3>
                  ${renderSectionContent(section)}
                </article>
              `
            )
            .join("")}
        </div>
      </section>

      ${codeAndSim}

      ${renderReviewBlock(topic)}

      <section class="section-band inner-band">
        <div class="section-heading">
          <div>
            <p class="eyebrow">Review</p>
            <h2>快速自我測驗</h2>
          </div>
        </div>
        <div class="quiz-list">
          ${topic.quiz
            .map(
              (item) => `
                <details>
                  <summary>${item.question}</summary>
                  <p>${item.answer}</p>
                </details>
              `
            )
            .join("")}
        </div>
      </section>
    `;

    if (topic.simulation) {
      setupSimulation(topic.simulation);
    }
  }

  function renderSidebar(topic, previousScrollTop) {
    const sidebar = document.querySelector("#sidebar-topics");

    // 手機版側欄疊在內容上方，預設全部收合，避免把課文擠到下面。
    if (stackedLayout.matches) {
      openSidebarUnits.clear();
    } else {
      openSidebarUnits.add(topic.unit.id);
    }

    getUnits().forEach((unit, unitIndex) => {
      const group = document.createElement("details");
      group.className = "sidebar-unit";
      group.classList.toggle("is-current", unit.id === topic.unit.id);
      group.open = openSidebarUnits.has(unit.id);
      group.innerHTML = `
        <summary>
          <span>${unitIndex + 1}. ${unit.title}</span>
          <span class="sidebar-unit-count" aria-label="${unit.topics.length} 個主題">${unit.topics.length}</span>
        </summary>
        <div class="sidebar-unit-topics"></div>
      `;
      group.addEventListener("toggle", () => {
        if (!group.isConnected) return;
        if (group.open) {
          openSidebarUnits.add(unit.id);
        } else {
          openSidebarUnits.delete(unit.id);
        }
      });

      const list = group.querySelector(".sidebar-unit-topics");
      if (!unit.topics.length) {
        list.innerHTML = '<p class="sidebar-empty">尚無主題</p>';
      }
      unit.topics.forEach((entry, topicIndex) => {
        const link = document.createElement("a");
        link.href = `#topic/${entry.id}`;
        link.textContent = `${unitIndex + 1}.${topicIndex + 1} ${entry.shortTitle}`;
        if (entry.id === topic.id) {
          link.className = "active";
          link.setAttribute("aria-current", "page");
        }
        list.appendChild(link);
      });
      sidebar.appendChild(group);
    });

    // 換主題時保留側欄捲動位置，並確保目前主題看得到（只捲側欄，不動頁面）。
    sidebar.scrollTop = previousScrollTop;
    const activeLink = sidebar.querySelector("a.active");
    if (!activeLink || stackedLayout.matches) return;
    const box = sidebar.getBoundingClientRect();
    const linkBox = activeLink.getBoundingClientRect();
    if (linkBox.top < box.top || linkBox.bottom > box.bottom) {
      sidebar.scrollTop += linkBox.top - box.top - (box.height - linkBox.height) / 2;
    }
  }

  function renderSectionContent(section) {
    const { body, points, table, note } = section;
    return [
      body ? `<p>${body}</p>` : "",
      points
        ? `<ul class="point-list">${points
            .map((point) => `<li><strong>${point.term}</strong><span>${point.text}</span></li>`)
            .join("")}</ul>`
        : "",
      table
        ? `
          <div class="table-scroll" tabindex="0" role="region" aria-label="${escapeAttribute(section.heading)}">
            <table class="compare-table">
              <thead>
                <tr>${table.headers.map((cell) => `<th scope="col">${cell}</th>`).join("")}</tr>
              </thead>
              <tbody>
                ${table.rows
                  .map(
                    ([label, ...cells]) =>
                      `<tr><th scope="row">${label}</th>${cells.map((cell) => `<td>${cell}</td>`).join("")}</tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        `
        : "",
      note ? `<p>${note}</p>` : ""
    ].join("");
  }

  function renderVisualBlock(topic) {
    if (!topic.visual) return "";
    return `
      <section class="learning-block visual-block">
        <img src="${topic.visual.src}" alt="${escapeAttribute(topic.visual.alt)}" />
        ${topic.visual.caption ? `<p class="visual-caption">${topic.visual.caption}</p>` : ""}
      </section>
    `;
  }

  function renderReviewBlock(topic) {
    if (!topic.review?.length) return "";
    return `
      <section class="section-band inner-band">
        <div class="section-heading">
          <div>
            <p class="eyebrow">Key Points</p>
            <h2>重點回顧</h2>
          </div>
        </div>
        <ul class="check-list">
          ${topic.review.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </section>
    `;
  }

  function renderCodeAndSim(topic) {
    if (!topic.pseudocode && !topic.simulation) return "";

    return `
      <section class="code-and-sim">
        ${
          topic.pseudocode
            ? `
              <div class="code-panel">
                <div class="panel-heading">
                  <h2>Pseudocode</h2>
                </div>
                <pre><code>${escapeHtml(topic.pseudocode)}</code></pre>
              </div>
            `
            : ""
        }
        ${
          topic.simulation
            ? `
              <div class="sim-panel">
                <div class="panel-heading">
                  <h2>互動模擬</h2>
                  <div class="sim-controls" aria-label="互動模擬控制">
                    <button type="button" class="ghost-button compact" data-sim-prev>上一步</button>
                    <button type="button" class="ghost-button compact" data-sim-next>下一步</button>
                    <button type="button" class="ghost-button compact" data-sim-reset>重置</button>
                  </div>
                </div>
                <div class="sim-state" data-sim-state></div>
                <div class="sim-processes ${topic.simulation.processes.some((name) => name.length > 4) ? "has-long-names" : ""}">
                  ${topic.simulation.processes
                    .map(
                      (process, index) => `
                        <div class="process-lane" data-lane="${index}">
                          <strong>${process}</strong>
                          <span></span>
                        </div>
                      `
                    )
                    .join("")}
                </div>
              </div>
            `
            : ""
        }
      </section>
    `;
  }

  function setupSimulation(simulation) {
    const states = simulation.states;
    let cursor = 0;
    const stateBox = document.querySelector("[data-sim-state]");
    const lanes = [...document.querySelectorAll(".process-lane")];
    const previousButton = document.querySelector("[data-sim-prev]");
    const nextButton = document.querySelector("[data-sim-next]");
    const resetButton = document.querySelector("[data-sim-reset]");

    function renderState() {
      const state = states[cursor];
      stateBox.innerHTML = simulation.metrics
        .map((metric, index) => `<span>${metric} = ${state.values[index]}</span>`)
        .join("");

      lanes.forEach((lane, index) => {
        const label = state.lanes[index] || "";
        lane.querySelector("span").textContent = label;
        lane.classList.toggle("critical", label === "critical section");
      });

      previousButton.disabled = cursor === 0;
      nextButton.disabled = cursor === states.length - 1;
      resetButton.disabled = cursor === 0;
    }

    previousButton.addEventListener("click", () => {
      cursor = Math.max(0, cursor - 1);
      renderState();
    });

    nextButton.addEventListener("click", () => {
      cursor = Math.min(states.length - 1, cursor + 1);
      renderState();
    });

    resetButton.addEventListener("click", () => {
      cursor = 0;
      renderState();
    });

    renderState();
  }

  function escapeHtml(value) {
    return value
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function escapeAttribute(value) {
    return escapeHtml(value).replaceAll("'", "&#039;");
  }

  function route() {
    const hash = window.location.hash || "#home";
    const [, routeName, topicId] = hash.match(/^#([^/]+)\/?(.*)$/) || [];

    if (routeName === "topic") {
      renderTopic(topicId);
      return;
    }

    renderHome();
  }

  window.addEventListener("hashchange", route);
  route();
})();
