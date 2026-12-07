import { describe, expect, test } from '@jest/globals';
import "jest-sorted";
import request from "supertest";

import { app } from '../../app/api.js';

describe("GET /api/tables/6b16d860703c448ee0758fb2", () => {
    test("200: Get table by id", () => {
        return request(app)
            .get('/api/tables/6b16d860703c448ee0758fb2')
            .expect(200)
            .then((res) => {
                const table = res.body.table;

                console.log(table);

                expect(table.name).toEqual("Dogs")
            })
    })
});