import { contactSettings } from "@/mocks/ContactSettings";
import { ContactAddress } from "@/mocks/Contact";
import type { ContactSettings } from "../settings.types";
import type { ContactItem } from "../types";

// Data in-memory selama backend belum ada; ganti isi fungsi dengan Axios nanti.
let db: ContactSettings = structuredClone(contactSettings);
const wait = (ms = 250) => new Promise((r) => setTimeout(r, ms));

export const contactSettingsService = {
	// Kartu kanal kontak untuk halaman publik.
	async getChannels(): Promise<ContactItem[]> {
		await wait();
		return ContactAddress;
	},
	async get(): Promise<ContactSettings> {
		await wait();
		return structuredClone(db);
	},
	async save(next: ContactSettings): Promise<ContactSettings> {
		await wait();
		db = structuredClone(next);
		return structuredClone(db);
	},
};
