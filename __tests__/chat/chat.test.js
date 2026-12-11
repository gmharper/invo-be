import { describe, expect, test } from '@jest/globals';
import "jest-sorted";
import request from "supertest";

import { app } from '../../app/api.js';

describe("/auth/chat", () => {
    test("POST /auth/chat", () => {
        return request(app)
            .post("/api/chat")
            .send({ input: null, prompt:"give me a random dog breed." })
            .expect(200)
            .then((res) => {
                console.log(res)
            })
    });
});