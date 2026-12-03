import { ObjectId } from "mongodb";

import { userIds, inventoryIds } from "./ids.js";

export const testInventories = [
    {
        _id: inventoryIds['to_do'],
        name: "To do",
        description: "A list of things I need to do.",
        columns: 6,
        slots: Array(48).fill({ item:null }),
        author: userIds['gmharper'],
        history: new ObjectId("6b071c35e08fef4214052237"),
        comments: [],
        createdAt: new Date(),
        updatedAt: new Date(),
    },
    {
        _id: inventoryIds['haikus'],
        name: "Haikus",
        description: "An inventory containing assorted haikus.",
        columns: 6,
        slots: Array(36).fill({ item:null }),
        author: userIds['gmharper'],
        history: new ObjectId("6b071c35e08fef4214052238"),
        comments: [],
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        _id: inventoryIds['test_inv_1'],
        name: "Test Inventory 1",
        description: "This is a test inventory.",
        columns: 4,
        slots: Array(40).fill({ item:null }),
        author: userIds['gmharper'],
        history: new ObjectId("6a7d21d34bbcae225dd3f69a"),
        comments: [new ObjectId("6a7b7523f90647a55640dcc7"), new ObjectId("6a7b7523f90647a55640dcc8"), new ObjectId("6a7b7523f90647a55640dcc9"), new ObjectId("6a7b7523f90647a55640dcca"), new ObjectId("6a7b7523f90647a55640dccb")],
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        _id: inventoryIds['test_inv_2'],
        name: "Test Inventory 2",
        description: "This is a test inventory.",
        columns: 8,
        slots: Array(40).fill({ item:null }),
        author: userIds['gmharper'],
        history: new ObjectId("6a7d21d34bbcae225dd3f69b"),
        comments: [new ObjectId("6a7b7523f90647a55640dccc"), new ObjectId("6a7b7523f90647a55640dccd")],
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        _id: inventoryIds['test_inv_3'],
        name: "Test Inventory 3",
        description: "This is a test inventory.",
        columns: 6,
        slots: Array(36).fill({ item:null }),
        author: userIds['gmharper'],
        history: new ObjectId("6a7d21d34bbcae225dd3f69c"),
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        _id: inventoryIds['test_inv_4'],
        name: "Test Inventory 4",
        description: "This is a test inventory.",
        columns: 6,
        slots: Array(36).fill({ item:null }),
        author: userIds['obi_wan'],
        history: new ObjectId("6a7d21d34bbcae225dd3f69d"),
        comments: [new ObjectId("6a7b7523f90647a55640dcce")],
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        _id: inventoryIds['test_inv_5'],
        name: "Test Inventory 5",
        description: "This is a test inventory.",
        columns: 6,
        slots: Array(36).fill({ item:null }),
        author: userIds['anakin'],
        history: new ObjectId("6a7d21d34bbcae225dd3f69e"),
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        _id: inventoryIds['test_inv_6'],
        name: "Test Inventory 6",
        description: "This is a test inventory.",
        columns: 6,
        slots: Array(36).fill({ item:null }),
        author: userIds['palpatine'],
        history: new ObjectId("6a7d21d34bbcae225dd3f69f"),
        comments: [new ObjectId("6a7b7523f90647a55640dccf")],
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        _id: inventoryIds['test_inv_7'],
        name: "Test Inventory 7",
        description: "This is a test inventory.",
        columns: 6,
        slots: Array(36).fill({ item:null }),
        author: userIds['palpatine'],
        history: new ObjectId("6a7d21d34bbcae225dd3f6a0"),
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        _id: inventoryIds['test_inv_8'],
        name: "Test Inventory 8",
        description: "This is a test inventory.",
        columns: 6,
        slots: Array(36).fill({ item:null }),
        author: userIds['obi_wan'],
        history: new ObjectId("6a7d21d34bbcae225dd3f6a1"),
        createdAt: new Date(),
        updatedAt: new Date()
    }
];