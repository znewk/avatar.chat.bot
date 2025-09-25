import { utils, writeFileXLSX } from "xlsx";

export const dateToString = (date: Date) => {
  const thisYear = `${date.getFullYear()}`;
  const thisMonth = `${date.getMonth() + 1}`;
  const thisDay = `${date.getDate()}`;
  const dateFormatted = `${thisYear}-${
    thisMonth.length === 1 ? `0${thisMonth}` : thisMonth
  }-${thisDay.length === 1 ? `0${thisDay}` : thisDay}`;
  return dateFormatted;
};

export function isSameDay(d1: Date, d2: Date) {
  return (
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate()
  );
}

export function isOneDayRange(d1: Date, d2: Date) {
  return Math.abs(d1.getDate() - d2.getDate()) === 1;
}

export const dateWithoutTime = (date: Date) => {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
};

export const exportFileExcel = <T>(
  data: T[],
  worksheetName: string,
  worksheetTitle: string,
  workbookName: string,
) => {
  const worksheet = utils.json_to_sheet([{}], {
    header: [worksheetTitle],
  });
  worksheet["!merges"] = [
    {
      s: { c: 0, r: 0 },
      e: { c: 14, r: 0 },
    },
  ];
  utils.sheet_add_json(worksheet, data, { origin: "A2" });

  const workbook = utils.book_new();
  utils.book_append_sheet(workbook, worksheet, worksheetName);

  return writeFileXLSX(workbook, workbookName);
};

export const stringToNumber = (numberStr: string): number => {
  return +numberStr.replace(",", ".");
};

export const normalizeNumber = (number: number): number => {
  return Number.isInteger(number) ? number : +number.toFixed(6);
};
