import { ObjectId } from "mongodb";
import { userIds, userPreferencesIds, inventoryIds, itemIds } from "./ids.js";

export const testUsers = [
    {
        _id: userIds['gmharper'],
        username: 'gmharper',
        name: 'George',
        email: 'georgemichaelharper@gmail.com',
        preferences: userPreferencesIds['gmharper'],
        dashboardTabs: [new ObjectId("6a7de95ba1251aebb264484c"), new ObjectId("6a7de95ba1251aebb264484d"), new ObjectId("6a7de95ba1251aebb264484e")],
        inventories: [inventoryIds["to_do"], inventoryIds["haikus"]],
        items: [...Object.values(itemIds)],
        machines: [],
        workflows: [],
        history: new ObjectId(),
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        _id: userIds['boba_fett'],
        username: 'bobafett',
        name: 'Boba Fett',
        email: 'bobafett@gmail.com',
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
        preferences: userPreferencesIds['anakin'],
        inventories: [inventoryIds['test_inv_5']],
        history: new ObjectId(),
        createdAt: new Date(),
        updatedAt: new Date()
    }
];