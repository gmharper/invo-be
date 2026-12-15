import { ObjectId } from "mongodb";
import { generateRandomItems } from "./getRandomItem.js";

import { userIds, itemIds, textIds, jsonIds, tableIds, apiIds } from "./ids.js";

export const testItems = [
    {
        _id: itemIds['test_item_any_1'],
        name: 'Test Any item 1',
        type: 'any',
        author: userIds['gmharper'],
        comments: [new ObjectId("6a7b7523f90647a55640dcd0"), new ObjectId("6a7b7523f90647a55640dcd1"), new ObjectId("6a7b7523f90647a55640dcd2")],
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        _id: itemIds['test_item_any_2'],
        name: 'Test Any item 2',
        type: 'any',
        author: userIds['gmharper'],
        comments: [new ObjectId("6a7b7523f90647a55640dcd0"), new ObjectId("6a7b7523f90647a55640dcd1"), new ObjectId("6a7b7523f90647a55640dcd2")],
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        _id: itemIds['test_item_any_3'],
        name: 'Test Any item 3',
        type: 'any',
        author: userIds['gmharper'],
        comments: [new ObjectId("6a7b7523f90647a55640dcd0"), new ObjectId("6a7b7523f90647a55640dcd1"), new ObjectId("6a7b7523f90647a55640dcd2")],
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        _id: itemIds['test_item_any_4'],
        name: 'Test Any item 4',
        type: 'any',
        author: userIds['gmharper'],
        comments: [new ObjectId("6a7b7523f90647a55640dcd0"), new ObjectId("6a7b7523f90647a55640dcd1"), new ObjectId("6a7b7523f90647a55640dcd2")],
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        _id: itemIds['test_item_json_1'],
        name: 'Test Json item 1',
        type: 'json',
        data: [[jsonIds['itemJson1'], { 'name':'Json 1', type:'json', 'path':null }]],
        selectedData: jsonIds['itemJson1'],
        author: userIds['gmharper'],
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        _id: itemIds['test_item_json_2'],
        name: 'Test Json item 2',
        type: 'json',
        data: [[jsonIds['itemJson2'], { 'name':'Json 2', type:'json', 'path':null }]],
        selectedData: jsonIds['itemJson2'],
        author: userIds['gmharper'],
        createdAt: new Date(),
        updatedAt: new Date()
    },   
    {
        _id: itemIds['test_item_json_3'],
        name: 'Test Json item 3',
        type: 'json',
        data: [[jsonIds['itemJson3'], { 'name':'Json 3', type:'json', 'path':null }]],
        selectedData: jsonIds['itemJson3'],
        author: userIds['gmharper'],
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        _id: itemIds['test_item_table_1'],
        name: 'Test Table item: Dogs',
        type: 'table',
        data: [[tableIds['dogs'], { 'name':'Dogs', type:'table', 'path':null }]],
        selectedData: tableIds['dogs'],
        author: userIds['gmharper'],
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        _id: itemIds['test_item_table_2'],
        name: 'Test Table item: Cars',
        type: 'table',
        data: [[tableIds['cars'], { 'name':'Cars', type:'table', 'path':null }]],
        selectedData: tableIds['cars'],
        author: userIds['gmharper'],
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        _id: itemIds['test_item_text_1'],
        name: 'Test Text item 1',
        type: 'text',
        data: [[textIds['itemText1'], { 'name':'Text', type:'text', 'path':null }]],
        selectedData: textIds['itemText1'],
        author: userIds['gmharper'],
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        _id: itemIds['test_item_text_2'],
        name: 'Test Text item 2',
        type: 'text',
        data: [[textIds['itemText2'], { 'name':'Text', type:'text', 'path':null }]],
        selectedData: textIds['itemText2'],
        author: userIds['gmharper'],
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        _id: itemIds['test_item_api_1'],
        name: 'Test Api item 1',
        type: 'api',
        data: [[apiIds['itemApi1'], { 'name':'Abba', type:'api', 'path':'https://itunes.apple.com/search?term=abba&entity=musicArtist' }]],
        selectedData: apiIds['itemApi1'],
        author: userIds['gmharper'],
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        _id: itemIds['test_item_api_2'],
        name: 'Test Api item 2',
        type: 'api',
        data: [[apiIds['itemApi2'], { 'name':'DnD', type:'api', 'path':'https://www.dnd5eapi.co/api/2014/spells' }]],
        selectedData: apiIds['itemApi2'],
        author: userIds['gmharper'],
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        _id: itemIds['test_item_api_3'],
        name: 'Test Api Item 3',
        type: 'any',
        data: [[apiIds['itemApi3'], { 'name':'Api', type:'api', 'path':null }]],
        selectedData: apiIds['itemApi3'],
        author: userIds['gmharper'],
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        _id: itemIds['test_item_api_4'],
        name: 'Test Api Item 4',
        type: 'any',
        data: [[apiIds['itemApi4'], { 'name':'Api', type:'api', 'path':null }]],
        selectedData: apiIds['itemApi4'],
        author: userIds['gmharper'],
        comments: [new ObjectId("6a7b7523f90647a55640dcd4"), new ObjectId("6a7b7523f90647a55640dcd5"), new ObjectId("6a7b7523f90647a55640dcd6"), new ObjectId("6a7b7523f90647a55640dcd7")],
        createdAt: new Date(),
        updatedAt: new Date()
    }
];