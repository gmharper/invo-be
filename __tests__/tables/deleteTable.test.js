import { describe, expect, test } from '@jest/globals';
import "jest-sorted";
import request from "supertest";

import { app } from '../../app/api.js';

describe("DELETE /api/tables/6b16d860703c448ee0758fb2", () => {
    test("200: Delete table by id", () => {
        return request(app)
            .delete(`/api/tables/6b16d860703c448ee0758fb2`)
            .expect(201)
            .then((res) => {
                expect(res.body.msg).toEqual("Table deleted successfully!");
            });
    })
});