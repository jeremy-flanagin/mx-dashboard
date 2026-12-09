"use client"

import React, {useCallback, useEffect, useState} from "react";
import {usePagination} from "@table-library/react-table-library/pagination";
// @ts-ignore
import {Body, Cell, Data, Header, HeaderCell, HeaderRow, Row, Table} from "@table-library/react-table-library";
import {StatisticData} from "@/app/lib/definitions";
import {getPlayerTableStatistics} from "@/app/lib/player-data";
import {Action, State} from "@table-library/react-table-library/types";
import {getTheme} from "@table-library/react-table-library/baseline";
import {useTheme} from "@table-library/react-table-library/theme";
import {Open_Sans} from "next/font/google";

const sans = Open_Sans({
    weight: '400',
    subsets: ['latin'],
})

const theme = useTheme([
    getTheme(),
    {
        Table: `
            box-shadow: 0 25px 50px -12px color-mix(oklch(27.8% 0.033 256.848), rgb(0 0 0 / 0.25));
            border-radius: 16px;
        `,
        HeaderRow: `
            color: #EEEEEE;
            background-color: #1A1A1A;
        `,
        Row: `
            color:hover: #FFFFFF; 
            color: #DDDDDD;
            &:nth-of-type(odd) {
              background-color: #2A2A2A;
            }
    
            &:nth-of-type(even) {
              background-color: #5E5E5E;
            }
        `,
    },
]);


export default function StatisticTable({uuid}: {uuid: string}) {
    const LIMIT = 20;

    const [filter, setFilter] = useState("");
    const [statistics, setStatistics] = useState<Data<StatisticData>>({
        nodes: []
    });

    const refreshStatistics = useCallback(async (params: {filter: string, page: number, limit: number}) => {
        setStatistics(await getPlayerTableStatistics({uuid: uuid, filter: params.filter, page: params.page, limit: params.limit}));
    }, []);

    useEffect(() => {
        refreshStatistics({
            filter: filter,
            page: 0,
            limit: LIMIT,
        });
    }, [refreshStatistics]);

    // features

    const pagination = usePagination(
        statistics,
        {
            state: {
                page: 0,
                size: LIMIT,
            },
            onChange: onPaginationChange,
        },
        {
            isServer: true,
        }
    );

    function onPaginationChange(action: Action, state: State) {
        refreshStatistics({
            filter: filter,
            page: state.page,
            limit: LIMIT,
        });
    }

    return (
        <div className={sans.className}>
            <Table data={statistics} pagination={pagination} theme={theme}>
                {(tableList: StatisticData[]) => (
                    <>
                        <Header>
                            <HeaderRow>
                                <HeaderCell>Check</HeaderCell>
                                <HeaderCell>Metric</HeaderCell>
                                <HeaderCell>Date</HeaderCell>
                                <HeaderCell>Value</HeaderCell>
                            </HeaderRow>
                        </Header>

                        <Body>
                            {tableList.map((statistic: StatisticData) => (
                                <Row item={statistic} key={statistic.id}>
                                    <Cell>{statistic.check}</Cell>
                                    <Cell>{statistic.metric}</Cell>
                                    <Cell>{statistic.dateTime.toLocaleDateString()}</Cell>
                                    <Cell>{statistic.value}</Cell>
                                </Row>
                            ))}
                        </Body>
                    </>
                )}
            </Table>
        </div>
    )
}