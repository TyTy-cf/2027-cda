import type { IResource } from "@/interfaces/IResource";

export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function fetchUrl<T>(url: string, method: string = 'GET'): Promise<T> {
  return fetch(url, {'method': method})
    .then((response: Response) => {
      if (response.ok) {
        return response.json();
      }
    });
}
