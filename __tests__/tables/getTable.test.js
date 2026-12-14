import { describe, expect, test } from '@jest/globals';
import "jest-sorted";
import request from "supertest";

import { app } from '../../app/api.js';

//////////////////////////////////////
// gmharper
describe("GET /api/tables?author=6a75f003ada1ee425aa74af9", () => {
    test("200: Returns tables by author", () => {
        return request(app)
            .get('/api/tables?author=6a75f003ada1ee425aa74af9')
            .expect(200)
            .then((res) => {
                expect(res.body.tables.length).toEqual(2);
            })
    })
});


describe("GET /api/tables/6b16d860703c448ee0758fb2", () => {
    test("200: Get table by id", () => {
        return request(app)
            .get('/api/tables/6b16d860703c448ee0758fb2')
            .expect(200)
            .then((res) => {
                const table = res.body.table;

                expect(table.name).toEqual("Dogs")
            })
    })
});