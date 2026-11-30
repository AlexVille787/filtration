import React from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import {
  setFormField,
  setFormErrors,
  resetForm,
  addService,
  updateService,
} from "../store/reducers";
import { nanoid } from "nanoid";

export const ServiceForm: React.FC = () => {
  const dispatch = useAppDispatch();
  const form = useAppSelector((state) => state.form);
  const { name, price, editingId, errors } = form;
  const isEditing = Boolean(editingId);

  const validate = () => {
    const newErrors: { name?: string; price?: string } = {};
    if (!name.trim()) newErrors.name = "Название обязательно";
    if (!price.trim()) newErrors.price = "Цена обязательна";
    else if (isNaN(Number(price)) || Number(price) <= 0)
      newErrors.price = "Цена должна быть числом > 0";
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      dispatch(setFormErrors(newErrors));
      return;
    }

    const serviceData = {
      id: editingId || nanoid(),
      name: name.trim(),
      price: Number(price),
    };

    if (isEditing) {
      dispatch(updateService(serviceData));
    } else {
      dispatch(addService(serviceData));
    }
    dispatch(resetForm());
  };

  return (
    <form className="service-form" onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <input
          type="text"
          placeholder="Название услуги"
          value={name}
          onChange={(e) => dispatch(setFormField("name", e.target.value))}
          className={errors.name ? "input-error" : ""}
        />
        {errors.name && <span className="error-text">{errors.name}</span>}
      </div>

      <div className="form-group">
        <input
          type="number"
          placeholder="Цена (₽)"
          value={price}
          onChange={(e) => dispatch(setFormField("price", e.target.value))}
          className={errors.price ? "input-error" : ""}
        />
        {errors.price && <span className="error-text">{errors.price}</span>}
      </div>

      <button type="submit">{isEditing ? "Сохранить" : "Добавить"}</button>

      {isEditing && (
        <button
          type="button"
          className="cancel"
          onClick={() => dispatch(resetForm())}
        >
          Отмена
        </button>
      )}
    </form>
  );
};
