export interface PhotoSource { label: string; url: string; }
export interface CountryPhotoSpec {
  country: string;
  document: string;
  printMm: { width: number | [number, number]; height: number | [number, number] } | null;
  printNote?: string;
  formattedPrintSize: string;
  calculatedPixelsAt300Dpi: string;
  head: string;
  background: string;
  digital: string;
  unedited: "required" | "not specified";
  sources: PhotoSource[];
}
export declare const checkedOn: string;
export declare const dpiStandard: number;
export declare const countries: CountryPhotoSpec[];
