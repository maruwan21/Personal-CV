// Kosong sampai login berhasil. Isi aslinya ada di private/data.js.
export let profile, flows, services, projects, journey, stack

export function hydrate(data) {
  ;({ profile, flows, services, projects, journey, stack } = data)
}
