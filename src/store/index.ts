import { createStore } from "redux";
import { createSelector } from "reselect";
import { rootReducer } from "./reducers";
import { RootState } from "../types";

export const store = createStore(rootReducer);

export const selectServices = (state: RootState) => state.services.items;
export const selectSearchTerm = (state: RootState) => state.filter.searchTerm;

export const selectFilteredServices = createSelector(
  [selectServices, selectSearchTerm],
  (services, searchTerm) => {
    if (!searchTerm.trim()) {
      return services;
    }
    return services.filter((service) =>
      service.name.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  },
);

export const selectFilterStats = createSelector(
  [selectFilteredServices, selectServices],
  (filteredServices, allServices) => ({
    found: filteredServices.length,
    total: allServices.length,
  }),
);
