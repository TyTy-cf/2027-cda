export const fetchData = <T>(url: string): Promise<T> => {
  return fetch(url).then((response) => {
    if (!response.ok) {
      throw new Error(`${url} returned HTTP ${response.status}`)
    }

    return response.json()
  })
}
