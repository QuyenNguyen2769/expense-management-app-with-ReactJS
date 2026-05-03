import { useState, useCallback } from 'react';
import CategoryModel from '../models/CategoryModel';

export const useCategoryPresenter = () => {
  const [transactionType, setTransactionType] = useState('expense'); // 'expense' or 'income'
  const [isEditMode, setIsEditMode] = useState(false);
  const [categories, setCategories] = useState(CategoryModel.getCategories('expense'));
  const [searchTerm, setSearchTerm] = useState('');

  const refreshCategories = useCallback((type = transactionType) => {
    const allCats = CategoryModel.getCategories(type);
    if (searchTerm) {
      setCategories(allCats.filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase())));
    } else {
      setCategories(allCats);
    }
  }, [transactionType, searchTerm]);

  const handleTypeChange = (type) => {
    setTransactionType(type);
    const allCats = CategoryModel.getCategories(type);
    if (searchTerm) {
        setCategories(allCats.filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase())));
    } else {
        setCategories(allCats);
    }
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
    const allCats = CategoryModel.getCategories(transactionType);
    setCategories(allCats.filter(c => c.name.toLowerCase().includes(term.toLowerCase())));
  };

  const toggleEditMode = () => {
    setIsEditMode(!isEditMode);
  };

  const addCategory = (name, icon, color) => {
    const newCat = {
      id: Date.now().toString(),
      name,
      icon,
      color
    };
    CategoryModel.addCategory(transactionType, newCat);
    refreshCategories();
  };

  const updateCategory = (id, name, icon, color) => {
    CategoryModel.updateCategory(transactionType, id, { name, icon, color });
    refreshCategories();
  };

  const deleteCategory = (id) => {
    CategoryModel.deleteCategory(transactionType, id);
    refreshCategories();
  };

  const reorderCategories = (newOrder) => {
      CategoryModel.reorderCategories(transactionType, newOrder);
      setCategories(newOrder);
  };

  return {
    transactionType,
    isEditMode,
    categories,
    searchTerm,
    handleTypeChange,
    handleSearch,
    toggleEditMode,
    addCategory,
    updateCategory,
    deleteCategory,
    reorderCategories
  };
};
