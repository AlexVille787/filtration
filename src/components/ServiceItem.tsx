import React from "react";
import { Service } from "../types";
import { useAppDispatch } from "../store/hooks";
import { deleteService, startEditing } from "../store/reducers";

interface ServiceItemProps {
  service: Service;
  searchTerm: string;
}

const highlightMatch = (text: string, search: string) => {
  if (!search.trim()) return text;
  const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(`(${escapedSearch})`, "gi");
  return text.split(regex).map((part, index) =>
    part.toLowerCase() === search.toLowerCase() ? (
      <span key={index} className="highlight">
        {part}
      </span>
    ) : (
      part
    ),
  );
};

export const ServiceItem: React.FC<ServiceItemProps> = ({
  service,
  searchTerm,
}) => {
  const dispatch = useAppDispatch();

  return (
    <li className="service-item">
      <div className="service-info">
        <span className="service-name">
          {highlightMatch(service.name, searchTerm)}
        </span>
        <span className="service-price">
          {service.price.toLocaleString("ru-RU")} ₽
        </span>
      </div>
      <div className="actions">
        <button
          className="edit-btn"
          onClick={() => dispatch(startEditing(service))}
        >
          ✎
        </button>
        <button
          className="delete-btn"
          onClick={() => dispatch(deleteService(service.id))}
        >
          ✕
        </button>
      </div>
    </li>
  );
};
