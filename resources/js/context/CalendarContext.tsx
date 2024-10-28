
import React, { createContext, ReactNode, useContext, useEffect, useReducer, useState } from "react";
import dayjs, { Dayjs } from 'dayjs';
import axios from "axios";
// import { getAllCronogramas } from "@/app/actions/cronogramas/route";

interface EventCalendar {
  id: string;
  nombre: string;
  description: string;
  cicloPHVA: string;
  date?: string;
  fecha_inicio: string;
  fecha_fin: string;
}

interface CalendarContextType {
  monthIndex: number;
  setMonthIndex: (index: number) => void;
  smallCalendarMonth: number | null;
  setSmallCalendarMonth: (index: number) => void;
  daySelected: Dayjs | null;
  setDaySelected: (day: Dayjs) => void;
  showEventModal: boolean;
  setShowEventModal: (show: boolean) => void;
  dispatchCalEvent: ({ type, payload }: { type: string; payload: EventCalendar }) => void;
  savedEvents: EventCalendar[];
  selectedEvent: EventCalendar | null;
  setSelectedEvent: (event: EventCalendar | null) => void;
  showDetailsModal: boolean;
  setShowDetailsModal: (show: boolean) => void;
  selectedActividad: any; // Puedes definir un tipo específico si tienes uno
  setSelectedActividad: (actividad: any) => void; // Usa el tipo correcto aquí también
}

const CalendarContext = createContext<CalendarContextType | undefined>(undefined);

function savedEventsReducer(state: EventCalendar[], { type, payload }: { type: string; payload: any }) {
  switch (type) {
    case "push":
      // Verifica si el evento ya existe; si no, agrégalo.
      return state.some(event => event.id === payload.id)
        ? state.map(event => event.id === payload.id ? payload : event) // Actualiza si existe
        : [...state, payload]; // Agrega si es nuevo

    case "set":
      return Array.isArray(payload) ? payload : state;

    case "delete":
      return state.filter(event => event.id !== payload.id);

    default:
      throw new Error("Action type not found");
  }
}



export const CalendarProvider = ({ children }: { children: ReactNode }) => {
  const [monthIndex, setMonthIndex] = useState(dayjs().month());
  const [smallCalendarMonth, setSmallCalendarMonth] = useState<number | null>(null);
  const [daySelected, setDaySelected] = useState<Dayjs | null>(null);
  const [showEventModal, setShowEventModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [savedEvents, dispatchCalEvent] = useReducer(savedEventsReducer, []);
  const [selectedEvent, setSelectedEvent] = useState<EventCalendar | null>(null);
  const [selectedActividad, setSelectedActividad] = useState<any>(null); // Nuevo estado para la actividad seleccionada

  useEffect(() => {
    const loadCronogramas = async () => {
      try {
        const response = await axios.get('/cronogramas/all'); // Asegúrate de que esta ruta existe
        const cronogramas = response.data;
        dispatchCalEvent({ type: "set", payload: cronogramas });
      } catch (error) {
        console.error('Error fetching cronogramas:', error);
      }
    };
    loadCronogramas();
  }, []);
  

  return (
    <CalendarContext.Provider value={{
      monthIndex,
      setMonthIndex,
      smallCalendarMonth,
      setSmallCalendarMonth,
      daySelected,
      setDaySelected,
      showEventModal,
      setShowEventModal,
      dispatchCalEvent,
      savedEvents,
      selectedEvent,
      setSelectedEvent,
      showDetailsModal,
      setShowDetailsModal,
      selectedActividad, // Añadir selectedActividad al contexto
      setSelectedActividad, // Añadir setSelectedActividad al contexto
    }}>
      {children}
    </CalendarContext.Provider>
  );
};

export const useCalendar = () => {
  const context = useContext(CalendarContext);
  if (context === undefined) {
    throw new Error("useCalendar must be used within a CalendarProvider");
  }
  return context;
};
