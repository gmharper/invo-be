import { ObjectId } from "mongodb";
import { userIds, userPreferencesIds, inventoryIds, itemIds } from "./ids.js";

import bcrypt from "bcrypt";

export const testUsers = [
    {
        _id: userIds['gmharper'],
        username: 'gmharper',
        name: 'George',
        email: 'georgemichaelharper@gmail.com',
        passwordHash: await bcrypt.hash("mypassword", 10),
        preferences: userPreferencesIds['gmharper'],
        dashboardTabs: [new ObjectId("6a7de95ba1251aebb264484c"), new ObjectId("6a7de95ba1251aebb264484d"), new ObjectId("6a7de95ba1251aebb264484e")],
        inventories: [inventoryIds["to_do"], inventoryIds["haikus"]],
        items: [...Object.values(itemIds)],
        machines: [],
        workflows: [],
        savedUrls: [
            ['dnd', { url:'', name:'DnD', description:'A list of spells from the dnd api.' }], 
            ['abba', { url:'https://itunes.apple.com/lookup?id=372976', name:'Abba', description:'A list of songs by Abba from the itunes api.'}], 
        ],
        history: new ObjectId(),
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        _id: userIds['boba_fett'],
        username: 'bobafett',
        name: 'Boba Fett',
        email: 'bobafett@gmail.com',
        passwordHash: await bcrypt.hash("mypassword", 10),
        preferences: userPreferencesIds['boba_fett'],
        history: new ObjectId(),
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        _id: userIds['darth_maul'],
        username: 'darth_maul',
        name: 'Darth Maul',
        email: 'darthmaul@gmail.com',
        passwordHash: await bcrypt.hash("mypassword", 10),
        preferences: userPreferencesIds['darth_maul'],
        history: new ObjectId(),
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        _id: userIds['darth_vader'],
        username: 'Vader',
        name: 'Darth Vader',
        email: 'darthvader@gmail.com',
        passwordHash: await bcrypt.hash("mypassword", 10),
        preferences: userPreferencesIds['darth_vader'],
        inventories: [inventoryIds['test_inv_3']],
        history: new ObjectId(),
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        _id: userIds['jar_jar'],
        username: 'jarjarOfficial',
        name: 'Jar-Jar Binks',
        email: 'jarjar@gmail.com',
        passwordHash: await bcrypt.hash("mypassword", 10),
        preferences: userPreferencesIds['jar_jar'],
        history: new ObjectId(),
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        _id: userIds['yoda'],
        username: 'y0da',
        name: 'Yoda',
        email: 'yoda@gmail.com',
        passwordHash: await bcrypt.hash("mypassword", 10),
        preferences: userPreferencesIds['yoda'],
        inventories: [inventoryIds['test_inv_1'], inventoryIds['test_inv_2']],
        history: new ObjectId(),
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        _id: userIds['obi_wan'],
        username: 'obiwan',
        name: 'Obi-wan Kenobi',
        email: 'obiwan@gmail.com',
        passwordHash: await bcrypt.hash("mypassword", 10),
        preferences: userPreferencesIds['obi_wan'],
        inventories: [inventoryIds['test_inv_4'], inventoryIds['test_inv_8']],
        history: new ObjectId(),
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        _id: userIds['palpatine'],
        username: 'palps',
        name: 'Emperor Palpatine',
        email: 'palpatine@gmail.com',
        passwordHash: await bcrypt.hash("mypassword", 10),
        preferences: userPreferencesIds['palpatine'],
        inventories: [inventoryIds['test_inv_6'], inventoryIds['test_inv_7']],
        history: new ObjectId(),
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        _id: userIds['anakin'],
        username: 'anakinS',
        name: 'Anakin Skywalker',
        email: 'anakin@gmail.com',
        passwordHash: await bcrypt.hash("mypassword", 10),
        preferences: userPreferencesIds['anakin'],
        inventories: [inventoryIds['test_inv_5']],
        history: new ObjectId(),
        createdAt: new Date(),
        updatedAt: new Date()
    }
];