import { useEffect, useState } from "react";

type Settled<T> = { source: unknown; data: T | null; error: boolean };

/**
 * Memuat data async sambil menyediakan status `loading` untuk skeleton.
 *
 * `fetcher` harus stabil (fungsi dari service, atau dibungkus useCallback),
 * kalau tidak, data akan dimuat ulang di setiap render. Saat `fetcher`
 * berganti (mis. slug berita berubah), `loading` kembali true sampai data
 * baru tiba, jadi konten lama tidak sempat tampil.
 */
export function useAsync<T>(fetcher: () => Promise<T>) {
	const [state, setState] = useState<Settled<T> | null>(null);

	useEffect(() => {
		let active = true;
		fetcher().then(
			(data) => {
				if (active) setState({ source: fetcher, data, error: false });
			},
			() => {
				if (active) setState({ source: fetcher, data: null, error: true });
			},
		);
		return () => {
			active = false;
		};
	}, [fetcher]);

	const current = state && state.source === fetcher ? state : null;
	return {
		data: current?.data ?? null,
		loading: current === null,
		error: current?.error ?? false,
	};
}
