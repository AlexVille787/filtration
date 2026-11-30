import { combineReducers } from "redux";
import { Service, FormState, FilterState, ServicesState } from "../types";

export const ADD_SERVICE = "ADD_SERVICE";
export const UPDATE_SERVICE = "UPDATE_SERVICE";
export const DELETE_SERVICE = "DELETE_SERVICE";
export const SET_SEARCH_TERM = "SET_SEARCH_TERM";
export const CLEAR_SEARCH = "CLEAR_SEARCH";
export const SET_FORM_FIELD = "SET_FORM_FIELD";
export const SET_FORM_ERRORS = "SET_FORM_ERRORS";
export const RESET_FORM = "RESET_FORM";
export const START_EDITING = "START_EDITING";

export const addService = (service: Service) => ({
  type: ADD_SERVICE,
  payload: service,
});
export const updateService = (service: Service) => ({
  type: UPDATE_SERVICE,
  payload: service,
});
export const deleteService = (id: string) => ({
  type: DELETE_SERVICE,
  payload: id,
});
export const setSearchTerm = (searchTerm: string) => ({
  type: SET_SEARCH_TERM,
  payload: searchTerm,
});
export const clearSearch = () => ({ type: CLEAR_SEARCH });
export const setFormField = (field: "name" | "price", value: string) => ({
  type: SET_FORM_FIELD,
  payload: { field, value },
});
export const setFormErrors = (errors: { name?: string; price?: string }) => ({
  type: SET_FORM_ERRORS,
  payload: errors,
});
export const resetForm = () => ({ type: RESET_FORM });
export const startEditing = (service: Service) => ({
  type: START_EDITING,
  payload: service,
});

const initialServicesState: ServicesState = {
  items: [
    { id: "1", name: "Разработка сайта", price: 50000 },
    { id: "2", name: "Дизайн логотипа", price: 15000 },
    { id: "3", name: "SEO-продвижение", price: 30000 },
  ],
};

const servicesReducer = (
  state = initialServicesState,
  action: any,
): ServicesState => {
  switch (action.type) {
    case ADD_SERVICE:
      return { ...state, items: [...state.items, action.payload] };
    case UPDATE_SERVICE:
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.payload.id ? action.payload : item,
        ),
      };
    case DELETE_SERVICE:
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload),
      };
    default:
      return state;
  }
};

const initialFilterState: FilterState = { searchTerm: "" };

const filterReducer = (
  state = initialFilterState,
  action: any,
): FilterState => {
  switch (action.type) {
    case SET_SEARCH_TERM:
      return { ...state, searchTerm: action.payload };
    case CLEAR_SEARCH:
      return { ...state, searchTerm: "" };
    default:
      return state;
  }
};

const initialFormState: FormState = {
  name: "",
  price: "",
  editingId: null,
  errors: {},
};

const formReducer = (state = initialFormState, action: any): FormState => {
  switch (action.type) {
    case SET_FORM_FIELD:
      return {
        ...state,
        [action.payload.field]: action.payload.value,
        errors: { ...state.errors, [action.payload.field]: undefined },
      };
    case SET_FORM_ERRORS:
      return { ...state, errors: action.payload };
    case RESET_FORM:
      return initialFormState;
    case START_EDITING:
      return {
        name: action.payload.name,
        price: String(action.payload.price),
        editingId: action.payload.id,
        errors: {},
      };
    default:
      return state;
  }
};

export const rootReducer = combineReducers({
  services: servicesReducer,
  filter: filterReducer,
  form: formReducer,
});
