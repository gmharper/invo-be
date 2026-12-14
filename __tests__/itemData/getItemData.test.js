import { describe, test } from '@jest/globals';
import "jest-sorted";
import request from "supertest";

import { app } from '../../app/api.js';

//////////////////////////////////////
// gmharper
describe("GET /api/itemData?author=6a75f003ada1ee425aa74af9", () => {
    test("200: Returns item data by author", () => {
        return request(app)
            .get('/api/itemData?author=6a75f003ada1ee425aa74af9')
            .expect(200)
            .then((res) => {
                expect(res.body.itemsData.length).toEqual(3);
            })
    })
});

describe("GET /api/itemData/6b16d84f7471fd01e513254f", () => {
    test("200: Get itemData by id", () => {
        return request(app)
            .get('/api/itemData/6b16d84f7471fd01e513254f')
            .expect(200)
            .then((res) => {
                const itemData = res.body.itemData;
            })
    })
});