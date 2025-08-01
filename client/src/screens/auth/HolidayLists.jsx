import React, { useState, useEffect } from "react";
import HolidayListHead from "../../components/AdminSideComponents/DashBoardHolidayList/HolidayListHead";
import HolidayTableContent from "../../components/AdminSideComponents/DashBoardHolidayList/HolidayTableContent";
import axios from "axios";

const HolidayLists = () => {
  const [holidays, setHolidays] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    fetchHolidays();
  }, []);

  const fetchHolidays = async () => {
    try {
      setIsLoading(true);
      setHasError(false);
      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/holidayList/holidays`
      );
      setHolidays(response?.data);
    } catch (error) {
      console.error("Error fetching holidays:", error);
      setHasError(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-1 bg-[#f2f6ff] p-3 md:p-6 overflow-auto">
      {/* Section Heading */}
      <HolidayListHead onHolidayAdded={fetchHolidays} />

      {/* Table Contents */}
      <HolidayTableContent
        holidays={holidays}
        isLoading={isLoading}
        hasError={hasError}
        setHolidays={setHolidays}
      />
    </div>
  );
};

export default HolidayLists;
