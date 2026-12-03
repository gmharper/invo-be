import { describe, expect, test } from '@jest/globals';
import "jest-sorted";
import request from "supertest";

import { app } from '../../app/api.js';

/////////////////////////////////////////
describe(" /auth/check-username", () => {
    test("check-username?input=gmharper", () => {
        return request(app)
            .get("/api/auth/check-username?input=gmharper")
            .expect(200)
            .then((res) => {
                expect(res.body).toBe(true)
            })
    });

    test("check-username?input=xqwerty", () => {
        return request(app)
            .get("/api/auth/check-username?input=xqwerty")
            .expect(200)
            .then((res) => {
                console.log(res.body)
                expect(res.body).toBe(false)
            })
    })
});