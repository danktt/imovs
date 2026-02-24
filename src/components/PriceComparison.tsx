// src/components/PriceComparison.tsx
import { Table, TableHeader, TableColumn, TableBody, TableRow, TableCell, User, Chip, Button } from "@heroui/react";

export const PriceComparison = ({ sources }: any) => {
    return (
        <div className="mt-8">
            <h3 className="text-xl font-bold mb-4">Onde encontrar este imóvel:</h3>
            <Table aria-label="Comparação de preços entre imobiliárias" shadow="none" className="border border-default-100 rounded-xl">
                <TableHeader>
                    <TableColumn>IMOBILIÁRIA</TableColumn>
                    <TableColumn>PREÇO ANUNCIADO</TableColumn>
                    <TableColumn>ATUALIZAÇÃO</TableColumn>
                    <TableColumn>AÇÃO</TableColumn>
                </TableHeader>
                <TableBody>
                    {sources.map((source: any) => (
                        <TableRow key={source.id}>
                            <TableCell>
                                <User
                                    name={source.agencyName}
                                    description="Imobiliária Parceira"
                                    avatarProps={{ src: source.agencyLogo }}
                                />
                            </TableCell>
                            <TableCell className="font-bold text-lg">
                                R$ {source.price}
                            </TableCell>
                            <TableCell>
                                <Chip size="sm" variant="flat" color="success">Sincronizado há 2h</Chip>
                            </TableCell>
                            <TableCell>
                                <Button size="sm" color="primary" variant="shadow">
                                    Ver no site original
                                </Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
};
