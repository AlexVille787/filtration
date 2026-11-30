import React from "react";
import { useAppSelector } from "../store/hooks";
import { selectFilteredServices, selectFilterStats } from "../store";
import { ServiceItem } from "./ServiceItem";

export const ServiceList: React.FC = () => {
  const filteredServices = useAppSelector(selectFilteredServices);
  const stats = useAppSelector(selectFilterStats);
  const searchTerm = useAppSelector((state) => state.filter.searchTerm);

  return (
    <div>
      <div className="stats">
        {searchTerm
          ? `Найдено: ${stats.found} из ${stats.total} услуг`
          : `Всего услуг: ${stats.total}`}
      </div>

      {filteredServices.length === 0 ? (
        <div className="no-results">
          {searchTerm ? "Услуги не найдены" : "Список услуг пуст"}
        </div>
      ) : (
        <ul className="service-list">
          {filteredServices.map((service) => (
            <ServiceItem
              key={service.id}
              service={service}
              searchTerm={searchTerm}
            />
          ))}
        </ul>
      )}
    </div>
  );
};
