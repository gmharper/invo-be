import { tableIds, userIds } from "./ids.js";

const defaultProps = {
    view: 'table',
    format: '',
    sort: null,
    sort_direction: 'ascending',
    focused_cell: null,
    selected: []
};

export const testTables = [
    {
        _id: tableIds['dogs'],
        name: 'Dogs',
        props: { ...defaultProps },
        columns: [
            { id:'id' },
            { id:'Name' }
        ],
        entries: [
            ['poodle', 'Poodle'],
            ['great_dane', 'Great Dane'],
            ['rottweiler', 'Rottweiler'],
            ['german_shepherd', 'German Shepherd'],
            ['beagle', 'Beagle'],
            ['golden_retriever', 'Golden Retriever']
        ],
        author: userIds['gmharper'],
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        _id: tableIds['cars'],
        name: 'Cars',
        props: { ...defaultProps },
        columns: [
            { id:'id' },
            { id:'Name' }
        ],
        entries: [
            ['aston_martin', 'Aston Martin'],
            ['ferrari', 'Ferrari'],
            ['ford', 'Ford'],
            ['rolls_royce', 'Rolls Royce'],
            ['audi', 'Audi'],
            ['volkswagen', 'Volkswagen']
        ],
        author: userIds['gmharper'],
        createdAt: new Date(),
        updatedAt: new Date()
    }
];