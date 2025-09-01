import React, { useState, useEffect, useRef } from "react";
import "./NestedCheckbox.css";

export default function NestedCheckbox() {
  const [checkedItems, setCheckedItems] = useState({
    fruits: { apple: false, banana: false, orange: false },
    vegetables: { carrot: false, broccoli: false, potato: false },
  });

  const [selectAll, setSelectAll] = useState(false);
  const fruitsRef = useRef();
  const vegetablesRef = useRef();

  useEffect(() => {
    const allFruits = Object.values(checkedItems.fruits);
    const allVeggies = Object.values(checkedItems.vegetables);

    fruitsRef.current.indeterminate =
      allFruits.some(Boolean) && !allFruits.every(Boolean);
    vegetablesRef.current.indeterminate =
      allVeggies.some(Boolean) && !allVeggies.every(Boolean);

    setSelectAll(allFruits.every(Boolean) && allVeggies.every(Boolean));
  }, [checkedItems]);

  const handleSelectAll = (e) => {
    const checked = e.target.checked;
    setSelectAll(checked);
    setCheckedItems({
      fruits: { apple: checked, banana: checked, orange: checked },
      vegetables: { carrot: checked, broccoli: checked, potato: checked },
    });
  };

  const handleCategoryChange = (category, checked) => {
    setCheckedItems((prev) => ({
      ...prev,
      [category]: Object.fromEntries(
        Object.keys(prev[category]).map((key) => [key, checked])
      ),
    }));
  };

  const handleItemChange = (category, item, checked) => {
    setCheckedItems((prev) => ({
      ...prev,
      [category]: { ...prev[category], [item]: checked },
    }));
  };

  return (
    <div className="checkbox-container">
      <label>
        <input
          type="checkbox"
          checked={selectAll}
          onChange={handleSelectAll}
        />
        Select All
      </label>

      <div className="category">
        <label>
          <input
            type="checkbox"
            ref={fruitsRef}
            checked={Object.values(checkedItems.fruits).every(Boolean)}
            onChange={(e) => handleCategoryChange("fruits", e.target.checked)}
          />
          Fruits
        </label>
        <div className="items">
          {Object.keys(checkedItems.fruits).map((fruit) => (
            <label key={fruit}>
              <input
                type="checkbox"
                checked={checkedItems.fruits[fruit]}
                onChange={(e) =>
                  handleItemChange("fruits", fruit, e.target.checked)
                }
              />
              {fruit}
            </label>
          ))}
        </div>
      </div>

      <div className="category">
        <label>
          <input
            type="checkbox"
            ref={vegetablesRef}
            checked={Object.values(checkedItems.vegetables).every(Boolean)}
            onChange={(e) => handleCategoryChange("vegetables", e.target.checked)}
          />
          Vegetables
        </label>
        <div className="items">
          {Object.keys(checkedItems.vegetables).map((veg) => (
            <label key={veg}>
              <input
                type="checkbox"
                checked={checkedItems.vegetables[veg]}
                onChange={(e) =>
                  handleItemChange("vegetables", veg, e.target.checked)
                }
              />
              {veg}
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
