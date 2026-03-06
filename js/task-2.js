class Storage {
  #items;

  constructor(items) {
    this.#items = items;
  }

  getItems() {
    return this.#items;
  }

  addItem(newItem) {
    this.#items.push(newItem);
  }

  removeItem(itemToRemove) {
    const itemIndex = this.#items.indexOf(itemToRemove);

    if (itemIndex !== -1) {
      this.#items.splice(itemIndex, 1);
    }
  }
}

const storage = new Storage(["Nanitoids", "Prolenger", "Antigravitator"]);
console.log(storage.getItems()); // ["Nanitoids", "Prolenger", "Antigravitator"]
storage.addItem("Droid");
console.log(storage.getItems()); // ["Nanitoids", "Prolonger", "Antigravitator", "Droid"]
storage.removeItem("Prolenger");
console.log(storage.getItems()); // ["Nanitoids", "Antigravitator", "Droid"]
