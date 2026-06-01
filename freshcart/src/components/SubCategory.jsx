function SubCategory({ subCategories, selectedSub, setSelectedSub }) {
  return (
    <div className="subCat">
      {subCategories.map((sub) => (
        <button
          key={sub.id}
          onClick={() => setSelectedSub(sub.id)}
          className={selectedSub === sub.id ? "active" : ""}
        >
          {sub.name}
        </button>
      ))}
    </div>
  );
}

export default SubCategory;
