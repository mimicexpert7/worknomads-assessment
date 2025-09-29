"use client";
import {
    CircularProgress,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
} from "@mui/material";
import Link from "next/link";

export default function DataTable<T extends { id: string }>(props: {
    loading?: boolean;
    rows: T[];
    columns: {
        field: keyof T | "actions";
        headerName: string;
        width?: number;
        flex?: number;
        renderCell?: (row: T) => React.ReactNode;
    }[];
    getRowLink?: (row: T) => string | undefined;
}) {
    const { loading, rows, columns, getRowLink } = props;
    return (
        <Paper variant="outlined">
            {loading ? (
                <CircularProgress sx={{ m: 2 }} />
            ) : (
                <Table size="small">
                    <TableHead>
                        <TableRow>
                            {columns.map((c) => (
                                <TableCell key={String(c.field)}>
                                    {c.headerName}
                                </TableCell>
                            ))}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {rows.map((r) => (
                            <TableRow key={r.id} hover>
                                {columns.map((c) => {
                                    const val = c.renderCell
                                        ? c.renderCell(r)
                                        : (r as any)[c.field as string];
                                    const link = getRowLink?.(r);
                                    return (
                                        <TableCell key={String(c.field)}>
                                            {link ? (
                                                <Link href={link}>{val}</Link>
                                            ) : (
                                                val
                                            )}
                                        </TableCell>
                                    );
                                })}
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            )}
        </Paper>
    );
}
