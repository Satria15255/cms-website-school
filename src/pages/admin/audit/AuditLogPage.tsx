import { useCallback, useEffect, useMemo, useState } from "react";
import { AuditLoadingSkeleton } from "@/components/skeletons/AdminSkeletons";
import AuditHeader from "@/features/audit/components/AuditHeader";
import AuditStats, {
	type Integrity,
} from "@/features/audit/components/AuditStats";
import DiffInspector from "@/features/audit/components/DiffInspector";
import AuditFilters from "@/features/audit/components/AuditFilters";
import AuditTable from "@/features/audit/components/AuditTable";
import AuditIntegrityNotice, {
	type VerifyResult,
} from "@/features/audit/components/AuditIntegrityNotice";
import { auditService } from "@/features/audit/services/audit.service";
import {
	PAGE_SIZE,
	filterEntries,
	getAuditStats,
	getPresetCounts,
} from "@/features/audit/auditUtils";
import { downloadArchive, downloadCsv } from "@/features/audit/exportArchive";
import type {
	AuditEntry,
	AuditFilters as Filters,
} from "@/features/audit/audit.types";

const DEFAULT_FILTERS: Filters = {
	query: "",
	module: "",
	action: "",
	user: "",
	rangeDays: 30,
	preset: "all",
};

const AuditLogPage = () => {
	const [entries, setEntries] = useState<AuditEntry[]>([]);
	const [loading, setLoading] = useState(true);
	const [refreshing, setRefreshing] = useState(false);
	const [error, setError] = useState("");
	const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
	const [page, setPage] = useState(1);
	const [selectedId, setSelectedId] = useState<string | null>(null);
	const [integrity, setIntegrity] = useState<Integrity>("checking");
	const [verifying, setVerifying] = useState(false);
	const [verifyResult, setVerifyResult] = useState<VerifyResult | null>(null);

	const users = useMemo(() => auditService.getUsers(), []);
	const userMap = useMemo(
		() => new Map(users.map((u) => [u.id, u])),
		[users],
	);

	const runVerify = useCallback(async () => {
		setVerifying(true);
		try {
			const r = await auditService.verify();
			setVerifyResult(r);
			setIntegrity(r.valid ? "valid" : "broken");
		} catch {
			setError("Verifikasi hash gagal dijalankan. Coba lagi.");
		} finally {
			setVerifying(false);
		}
	}, []);

	const load = useCallback(async () => {
		try {
			setEntries(await auditService.getAll());
			setError("");
		} catch {
			setError("Log aktivitas gagal dimuat. Muat ulang halaman.");
		} finally {
			setLoading(false);
			setRefreshing(false);
		}
	}, []);

	useEffect(() => {
		load();
		runVerify();
	}, [load, runVerify]);

	const filtered = useMemo(
		() => filterEntries(entries, filters, userMap),
		[entries, filters, userMap],
	);
	const stats = useMemo(() => getAuditStats(entries), [entries]);
	const counts = useMemo(() => getPresetCounts(entries), [entries]);

	const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
	const current = Math.min(page, pages);
	const rows = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

	// Entri terpilih; bila belum ada, tampilkan entri terbaru yang punya payload diff.
	const selected =
		entries.find((e) => e.id === selectedId) ??
		filtered.find((e) => e.before || e.after) ??
		null;
	const latestSession =
		entries.find((e) => e.action === "LOGIN" && e.userId === "admin.humas")
			?.session ?? null;

	const changeFilters = (patch: Partial<Filters>) => {
		setFilters((f) => ({ ...f, ...patch }));
		setPage(1);
	};

	const handleRefresh = () => {
		setRefreshing(true);
		load();
		runVerify();
	};

	return (
		<div className="flex flex-col gap-6">
			<AuditHeader
				email="admin.humas@smpnusantara.sch.id"
				session={latestSession}
				onExportZip={() => downloadArchive(entries, userMap)}
				onExportCsv={() => downloadCsv(filtered, userMap)}
			/>
			{error && (
				<p role="alert" className="text-sm text-red-600">
					{error}
				</p>
			)}

			{loading ? (
				<AuditLoadingSkeleton />
			) : (
				<>
					<AuditStats stats={stats} integrity={integrity} />
					<DiffInspector
						entry={selected}
						user={
							selected ? userMap.get(selected.userId) : undefined
						}
					/>
					<AuditFilters
						filters={filters}
						users={users}
						counts={counts}
						onChange={changeFilters}
					/>
					<AuditTable
						rows={rows}
						totalFiltered={filtered.length}
						page={current}
						pages={pages}
						selectedId={selected?.id ?? null}
						users={userMap}
						refreshing={refreshing}
						onPage={setPage}
						onSelect={setSelectedId}
						onRefresh={handleRefresh}
					/>
					<AuditIntegrityNotice
						verifying={verifying}
						result={verifyResult}
						onVerify={runVerify}
					/>
				</>
			)}
		</div>
	);
};

export default AuditLogPage;
