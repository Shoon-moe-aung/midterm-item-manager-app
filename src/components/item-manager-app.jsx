import "./item-manager-app.css";
import { useState, useRef } from "react";

import deleteLogo from "../assets/delete.svg";
import stationaryLogo from "../assets/ink_pen.svg";
import kitchenwareLogo from "../assets/flatware.svg";
import applianceLogo from "../assets/electrical_services.svg";

function ItemManager() {
  /*
   * !!! IMPORTANT !!!
   * - You MUST use the given states and refs in your code.
   * - You MAY add additional state, refs, and variables if needed.
   */
  const [items, setItems] = useState([
    {
      id: 1,
      name: "Color Pencil Set 32",
      category: "Stationary",
      price: 11.99,
    },
    { id: 2, name: "Small Kitty Lamp", category: "Appliance", price: 44.88 },
    { id: 3, name: "Knife Set 4pcs", category: "Kitchenware", price: 23.11 },
  ]);

  const [errorMsg, setErrorMsg] = useState("");

  const nameRef = useRef(null);
  const categoryRef = useRef(null);
  const priceRef = useRef(null);

  const CATEGORIES = ["Stationary", "Kitchenware", "Appliance"];

  const normalize = (s) => (s ?? "").trim().toLowerCase();

  const nextId = () => {
    let maxId = 0;
    for (const it of items) maxId = Math.max(maxId, it.id);
    return maxId + 1;
  };

  const getCategoryIcon = (cat) => {
    if (cat === "Stationary") return stationaryLogo;
    if (cat === "Kitchenware") return kitchenwareLogo;
    if (cat === "Appliance") return applianceLogo;
    return null;
  };

  const clearForm = () => {
    if (nameRef.current) nameRef.current.value = "";
    if (categoryRef.current) categoryRef.current.value = "";
    if (priceRef.current) priceRef.current.value = "";
  };

  const validate = (name, category, price) => {
    const trimmedName = (name ?? "").trim();
    if (!trimmedName) return "Item name must not be empty";

    const isDup = items.some(
      (it) => normalize(it.name) === normalize(trimmedName)
    );
    if (isDup) return "Item must not be duplicated";

    if (!CATEGORIES.includes(category)) return "Please select a category";

    const p = Number(price);
    if (Number.isNaN(p) || p < 0) return "Price must not be less than 0";

    return "";
  };

  const onAddItem = () => {
    const name = nameRef.current ? nameRef.current.value : "";
    const category = categoryRef.current ? categoryRef.current.value : "";
    const price = priceRef.current ? priceRef.current.value : "";

    const msg = validate(name, category, price);
    if (msg) {
      setErrorMsg(msg);
      return;
    }

    const newItem = {
      id: nextId(),
      name: name.trim(),
      category,
      price: Number(price),
    };

    setItems((prev) => [...prev, newItem]);
    setErrorMsg("");
    clearForm();
  };

  const onDeleteItem = (id) => {
    setItems((prev) => prev.filter((it) => it.id !== id));
  };

  // You must use this ref for the item name input

  //TODO: Your code goes here

  /*
   * !!! IMPORTANT !!!
   * - Implement your output based on the given sample layout.
   * - The id and className attributes below MUST be preserved.
   * - Your CSS MUST use the existing id and className selectors.
   */
  return (
    <>
      <div id="h1">Item Management</div>

      <div id="data-area">
        <table id="item-table" className="item-table">
          <thead>
            <tr>
              <th id="col-item-id">ID</th>
              <th id="col-item-name">Name</th>
              <th id="col-item-category">Category</th>
              <th id="col-item-price">Price</th>
              <th id="col-item-action">Action</th>
            </tr>
          </thead>
          <tbody>
            {/*
             * TODO: Your code goes here
             * !!! IMPORTANT !!!
             * - All items must be listed here (above the form row).
             * - Your input form must be implemented as the LAST row in this table.
             */}
            {items.map((it) => (
              <tr key={it.id}>
                <td className="col-id">{it.id}</td>
                <td className="col-name">{it.name}</td>

                <td className="col-category">
                  <img
                    className="cat-icon"
                    src={getCategoryIcon(it.category)}
                    alt={it.category}
                    title={it.category}
                  />
                </td>

                <td className="col-price">{Number(it.price).toFixed(2)}</td>

                <td className="col-action">
                  <button
                    className="icon-btn"
                    type="button"
                    onClick={() => onDeleteItem(it.id)}
                    title="Delete"
                    aria-label="Delete"
                  >
                    <img
                      className="delete-icon"
                      src={deleteLogo}
                      alt="delete"
                    />
                  </button>
                </td>
              </tr>
            ))}

            <tr>
              <td className="col-id"></td>

              <td className="col-name">
                <input className="input" ref={nameRef} />
              </td>

              <td className="col-category">
                <select className="select" ref={categoryRef} defaultValue="">
                  <option value=""></option>
                  <option value="Stationary">Stationary</option>
                  <option value="Kitchenware">Kitchenware</option>
                  <option value="Appliance">Appliance</option>
                </select>
              </td>

              <td className="col-price">
                <input
                  className="input"
                  type="number"
                  min="0"
                  step="0.01"
                  ref={priceRef}
                />
              </td>

              <td className="col-action">
                <button className="add-btn" type="button" onClick={onAddItem}>
                  Add Item
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div id="error-message">{errorMsg}</div>
    </>
  );
}

export default ItemManager;
