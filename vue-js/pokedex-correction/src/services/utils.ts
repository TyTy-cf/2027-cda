import type {IPokedex} from "@/interfaces/IPokedex.ts";

export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function getImage(img: string|null): string {
  if (img) return img;
  return '';
}

export function formatId(entry: number): string {
  let id: string = '';
  if (entry < 10) {
    id = '00' + entry;
  } else if (entry < 100) {
    id = '0' + entry;
  } else {
    id = entry.toString();
  }
  return id;
}

export function fetchUrl<T>(url: string, method: string = 'GET'): Promise<T> {
  return fetch(url, {'method': method})
    .then((response: Response) => {
      if (response.ok) {
        return response.json();
      }
    });
}
