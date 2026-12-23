const { Plugin, ItemView } = require("gnas");

function element(tag, text, parent) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  parent.append(node);
  return node;
}

class SnapshotView extends ItemView {
  constructor(app) {
    super();
    this.app = app;
  }

  getViewType() {
    return "engreel-skill-snapshot";
  }

  getDisplayText() {
    return "Ảnh chụp kỹ năng";
  }

  async onOpen() {
    const status = element("p", "Đang tải…", this.containerEl);
    const skills = await this.app.engreel.getSkills();
    const list = element("ul", undefined, this.containerEl);
    list.className = "engreel-skill-snapshot";
    for (const skill of skills) {
      const row = element("li", undefined, list);
      element("span", `${skill.name}: ${skill.rating} (${skill.rank})`, row);
      const button = element("button", "Đọc to", row);
      button.type = "button";
      button.className = "btn";
      button.addEventListener("click", () => this.app.engreel.speak(`${skill.name}, ${skill.rank}`));
    }
    status.textContent = skills.length ? "Kỹ năng hiện tại." : "Chưa có điểm kỹ năng.";
  }
}

module.exports = class SkillSnapshot extends Plugin {
  onload() {
    this.registerView("engreel-skill-snapshot", () => new SnapshotView(this.app));
    this.addCommand({
      id: "open",
      name: "Mở ảnh chụp kỹ năng",
      callback: () => this.app.workspace.openView("engreel-skill-snapshot"),
    });
  }
};
