import { jsonIds, userIds } from "./ids.js"

export const testJson = [
    {
        _id: jsonIds['itemJson1'],
        props: {
            view: 'json',
            show_path: false
        },
        value: {
            "resultCount":50,
            "results": [
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"ABBA", "artistLinkUrl":"https://music.apple.com/us/artist/abba/372976?uo=4", "artistId":372976, "amgArtistId":3492, "primaryGenreName":"Pop", "primaryGenreId":14}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"ABBA PRAISE", "artistLinkUrl":"https://music.apple.com/us/artist/abba-praise/1469860509?uo=4", "artistId":1469860509, "primaryGenreName":"Christian", "primaryGenreId":22}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"Abba Wayne", "artistLinkUrl":"https://music.apple.com/us/artist/abba-wayne/1360271936?uo=4", "artistId":1360271936, "primaryGenreName":"Worldwide", "primaryGenreId":19}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"Abba", "artistLinkUrl":"https://music.apple.com/us/artist/abba/6773151828?uo=4", "artistId":6773151828}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"ABBA World Revival", "artistLinkUrl":"https://music.apple.com/us/artist/abba-world-revival/541578146?uo=4", "artistId":541578146, "primaryGenreName":"Pop", "primaryGenreId":14}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"Dimi Mint Abba", "artistLinkUrl":"https://music.apple.com/us/artist/dimi-mint-abba/159619036?uo=4", "artistId":159619036, "amgArtistId":50144, "primaryGenreName":"Worldwide", "primaryGenreId":19}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"Ivan Molina & Abba Padre Band", "artistLinkUrl":"https://music.apple.com/us/artist/ivan-molina-abba-padre-band/833607363?uo=4", "artistId":833607363, "primaryGenreName":"Christian", "primaryGenreId":22}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"$abba", "artistLinkUrl":"https://music.apple.com/us/artist/%24abba/1488156280?uo=4", "artistId":1488156280, "primaryGenreName":"Instrumental", "primaryGenreId":53}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"$abba", "artistLinkUrl":"https://music.apple.com/us/artist/%24abba/1631854635?uo=4", "artistId":1631854635, "primaryGenreName":"Hip-Hop/Rap", "primaryGenreId":18}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"ABBA (SPLIT)", "artistLinkUrl":"https://music.apple.com/us/artist/abba-split/397736376?uo=4", "artistId":397736376}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"Ab Ba", "artistLinkUrl":"https://music.apple.com/us/artist/ab-ba/1524595772?uo=4", "artistId":1524595772, "primaryGenreName":"Alternative", "primaryGenreId":20}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"abba", "artistLinkUrl":"https://music.apple.com/us/artist/abba/1815661212?uo=4", "artistId":1815661212, "primaryGenreName":"Hip-Hop/Rap", "primaryGenreId":18}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"abba", "artistLinkUrl":"https://music.apple.com/us/artist/abba/1664883526?uo=4", "artistId":1664883526, "primaryGenreName":"Hip-Hop/Rap", "primaryGenreId":18}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"Benny Andersson", "artistLinkUrl":"https://music.apple.com/us/artist/benny-andersson/376154?uo=4", "artistId":376154, "amgArtistId":51752, "primaryGenreName":"Pop", "primaryGenreId":14}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"Agnetha Fältskog", "artistLinkUrl":"https://music.apple.com/us/artist/agnetha-f%C3%A4ltskog/13118309?uo=4", "artistId":13118309, "amgArtistId":74834, "primaryGenreName":"Pop", "primaryGenreId":14}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"ABBA Piano Covers", "artistLinkUrl":"https://music.apple.com/us/artist/abba-piano-covers/1682033249?uo=4", "artistId":1682033249, "primaryGenreName":"Pop", "primaryGenreId":14}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"ABBA", "artistLinkUrl":"https://music.apple.com/us/artist/abba/1460171513?uo=4", "artistId":1460171513}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"ABBA Zulu", "artistLinkUrl":"https://music.apple.com/us/artist/abba-zulu/1306939614?uo=4", "artistId":1306939614, "primaryGenreName":"R&B/Soul", "primaryGenreId":15}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"Abba Pater Worship", "artistLinkUrl":"https://music.apple.com/us/artist/abba-pater-worship/1618800021?uo=4", "artistId":1618800021, "primaryGenreName":"Christian", "primaryGenreId":22}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"ABBA-DJ", "artistLinkUrl":"https://music.apple.com/us/artist/abba-dj/105311823?uo=4", "artistId":105311823, "amgArtistId":612090, "primaryGenreName":"Dance", "primaryGenreId":17}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"Abba$", "artistLinkUrl":"https://music.apple.com/us/artist/abba%24/1756301366?uo=4", "artistId":1756301366, "primaryGenreName":"Gangsta Rap", "primaryGenreId":1071}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"Abba Bogin", "artistLinkUrl":"https://music.apple.com/us/artist/abba-bogin/258798626?uo=4", "artistId":258798626, "primaryGenreName":"Classical", "primaryGenreId":5}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"Stella Abba Seal", "artistLinkUrl":"https://music.apple.com/us/artist/stella-abba-seal/1879564232?uo=4", "artistId":1879564232}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"ABBA Stars", "artistLinkUrl":"https://music.apple.com/us/artist/abba-stars/545092334?uo=4", "artistId":545092334, "primaryGenreName":"Pop", "primaryGenreId":14}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"GARMI ABBA", "artistLinkUrl":"https://music.apple.com/us/artist/garmi-abba/1636396704?uo=4", "artistId":1636396704, "primaryGenreName":"Country", "primaryGenreId":6}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"Abba Karib", "artistLinkUrl":"https://music.apple.com/us/artist/abba-karib/1332132461?uo=4", "artistId":1332132461, "primaryGenreName":"Worldwide", "primaryGenreId":19}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"Abba Padre", "artistLinkUrl":"https://music.apple.com/us/artist/abba-padre/733789310?uo=4", "artistId":733789310, "primaryGenreName":"Praise & Worship", "primaryGenreId":1103}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"Abba Alabanza", "artistLinkUrl":"https://music.apple.com/us/artist/abba-alabanza/1585331626?uo=4", "artistId":1585331626, "primaryGenreName":"Reggae", "primaryGenreId":24}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"Abba Experience", "artistLinkUrl":"https://music.apple.com/us/artist/abba-experience/1527458113?uo=4", "artistId":1527458113, "primaryGenreName":"Rock", "primaryGenreId":21}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"Cheikh Ould Abba", "artistLinkUrl":"https://music.apple.com/us/artist/cheikh-ould-abba/379624288?uo=4", "artistId":379624288}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"Abba Teuchi", "artistLinkUrl":"https://music.apple.com/us/artist/abba-teuchi/1715687959?uo=4", "artistId":1715687959, "primaryGenreName":"Hip-Hop/Rap", "primaryGenreId":18}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"Rex Abba", "artistLinkUrl":"https://music.apple.com/us/artist/rex-abba/1444636565?uo=4", "artistId":1444636565, "primaryGenreName":"Hip-Hop/Rap", "primaryGenreId":18}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"Abba-Esque", "artistLinkUrl":"https://music.apple.com/us/artist/abba-esque/528715899?uo=4", "artistId":528715899, "amgArtistId":868415, "primaryGenreName":"Pop", "primaryGenreId":14}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"Abba Gargando", "artistLinkUrl":"https://music.apple.com/us/artist/abba-gargando/434665119?uo=4", "artistId":434665119, "primaryGenreName":"Worldwide", "primaryGenreId":19}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"Abba's Child", "artistLinkUrl":"https://music.apple.com/us/artist/abbas-child/1716092485?uo=4", "artistId":1716092485, "primaryGenreName":"R&B/Soul", "primaryGenreId":15}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"Abba Revival Band", "artistLinkUrl":"https://music.apple.com/us/artist/abba-revival-band/95149920?uo=4", "artistId":95149920, "primaryGenreName":"Pop", "primaryGenreId":14}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"Hourou Abba", "artistLinkUrl":"https://music.apple.com/us/artist/hourou-abba/1858574331?uo=4", "artistId":1858574331, "primaryGenreName":"Worldwide", "primaryGenreId":19}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"Groupe de prière Abba", "artistLinkUrl":"https://music.apple.com/us/artist/groupe-de-pri%C3%A8re-abba/1575189283?uo=4", "artistId":1575189283, "primaryGenreName":"Gospel", "primaryGenreId":1101}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"Abba Bank$", "artistLinkUrl":"https://music.apple.com/us/artist/abba-bank%24/1460638399?uo=4", "artistId":1460638399, "primaryGenreName":"Hip-Hop/Rap", "primaryGenreId":18}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"ABBA Tribute", "artistLinkUrl":"https://music.apple.com/us/artist/abba-tribute/80004665?uo=4", "artistId":80004665, "primaryGenreName":"Tribute", "primaryGenreId":100022}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"Abba Tribute Band", "artistLinkUrl":"https://music.apple.com/us/artist/abba-tribute-band/325987474?uo=4", "artistId":325987474, "primaryGenreName":"Tribute", "primaryGenreId":100022}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"Cast of Abba-Salutely 70's", "artistLinkUrl":"https://music.apple.com/us/artist/cast-of-abba-salutely-70s/1071444631?uo=4", "artistId":1071444631, "primaryGenreName":"Pop", "primaryGenreId":14}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"Abba Zabba", "artistLinkUrl":"https://music.apple.com/us/artist/abba-zabba/915969459?uo=4", "artistId":915969459, "primaryGenreName":"Pop", "primaryGenreId":14}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"ABBA NRG", "artistLinkUrl":"https://music.apple.com/us/artist/abba-nrg/680914623?uo=4", "artistId":680914623, "primaryGenreName":"Dance", "primaryGenreId":17}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"Abba Jinjina", "artistLinkUrl":"https://music.apple.com/us/artist/abba-jinjina/1691375990?uo=4", "artistId":1691375990, "primaryGenreName":"Singer/Songwriter", "primaryGenreId":10}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"Abba Worship Music", "artistLinkUrl":"https://music.apple.com/us/artist/abba-worship-music/1728677461?uo=4", "artistId":1728677461, "primaryGenreName":"Pop", "primaryGenreId":14}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"abba father", "artistLinkUrl":"https://music.apple.com/us/artist/abba-father/327843578?uo=4", "artistId":327843578, "primaryGenreName":"Christian Rock", "primaryGenreId":1098}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"Abba Collabs Studio", "artistLinkUrl":"https://music.apple.com/us/artist/abba-collabs-studio/1750612452?uo=4", "artistId":1750612452, "primaryGenreName":"Christian", "primaryGenreId":22}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"Bar Abba", "artistLinkUrl":"https://music.apple.com/us/artist/bar-abba/1525023433?uo=4", "artistId":1525023433, "primaryGenreName":"Hip-Hop/Rap", "primaryGenreId":18}, 
                {"wrapperType":"artist", "artistType":"Artist", "artistName":"The Abba-Fever Tribute Show", "artistLinkUrl":"https://music.apple.com/us/artist/the-abba-fever-tribute-show/515993212?uo=4", "artistId":515993212, "primaryGenreName":"Pop", "primaryGenreId":14}]
            },
        author: userIds['gmharper'],
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        _id: jsonIds['itemJson2'],
        props: {
            view: 'json',
            show_path: false
        },
        value: {
            "user": {
                "id": "usr_847291",
                "name": {
                "first": "Olivia",
                "last": "Carter"
                },
                "email": "olivia.carter@example.com",
                "age": 29,
                "isActive": true,
                "address": {
                "street": "42 Oak Lane",
                "city": "Bath",
                "postcode": "BA1 2XY",
                "country": "United Kingdom",
                "coordinates": {
                    "latitude": 51.3813,
                    "longitude": -2.3590
                }
                },
                "preferences": {
                "theme": "dark",
                "language": "en-GB",
                "notifications": {
                    "email": true,
                    "sms": false,
                    "push": true
                }
                }
            },
            "account": {
                "createdAt": "2024-06-12T14:23:11Z",
                "plan": {
                "name": "Pro",
                "price": 19.99,
                "currency": "GBP"
                },
                "usage": {
                "storage": {
                    "usedGB": 78.5,
                    "limitGB": 100
                },
                "apiCalls": {
                    "currentMonth": 12483,
                    "remaining": 7517
                }
                }
            },
            "orders": [
                {
                "orderId": "ord_1001",
                "date": "2026-12-01",
                "status": "delivered",
                "items": [
                    {
                    "sku": "LP-001",
                    "name": "Laptop",
                    "price": 899.99,
                    "quantity": 1
                    },
                    {
                    "sku": "MS-002",
                    "name": "Wireless Mouse",
                    "price": 24.99,
                    "quantity": 2
                    }
                ],
                "shipping": {
                    "carrier": "Royal Mail",
                    "trackingNumber": "RM123456789GB"
                }
                },
                {
                "orderId": "ord_1002",
                "date": "2026-12-05",
                "status": "processing",
                "items": [
                    {
                    "sku": "KB-101",
                    "name": "Mechanical Keyboard",
                    "price": 119.99,
                    "quantity": 1
                    }
                ]
                }
            ],
            "devices": [
                {
                "deviceId": "dev_a1",
                "type": "mobile",
                "os": {
                    "name": "Android",
                    "version": "15"
                },
                "lastSeen": "2026-12-07T19:42:00Z"
                },
                {
                "deviceId": "dev_b2",
                "type": "desktop",
                "os": {
                    "name": "Windows",
                    "version": "11"
                },
                "lastSeen": "2026-12-07T20:10:00Z"
                }
            ],
            "analytics": {
                "sessions": {
                "today": 5,
                "thisWeek": 23,
                "thisMonth": 87
                },
                "topPages": [
                {
                    "path": "/dashboard",
                    "views": 1520
                },
                {
                    "path": "/reports",
                    "views": 934
                }
                ]
            },
            "metadata": {
                "tags": ["premium", "beta-tester", "newsletter"],
                "customFields": {
                "source": "referral",
                "campaign": {
                    "id": "cmp_2026_winter",
                    "name": "Winter Promotion"
                }
                }
            }
        },
        author: userIds['gmharper'],
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        _id: jsonIds['itemJson3'],
        name: 'Item Json 3',
        props: {
            view: 'json',
            show_path: false
        },
        value: {
            "user": {
                "id": "usr_847291",
                "name": {
                "first": "Olivia",
                "last": "Carter"
                },
                "email": "olivia.carter@example.com",
                "age": 29,
                "isActive": true,
                "address": {
                "street": "42 Oak Lane",
                "city": "Bath",
                "postcode": "BA1 2XY",
                "country": "United Kingdom",
                "coordinates": {
                    "latitude": 51.3813,
                    "longitude": -2.3590
                }
                },
                "preferences": {
                "theme": "dark",
                "language": "en-GB",
                "notifications": {
                    "email": true,
                    "sms": false,
                    "push": true
                }
                }
            },
            "account": {
                "createdAt": "2024-06-12T14:23:11Z",
                "plan": {
                "name": "Pro",
                "price": 19.99,
                "currency": "GBP"
                },
                "usage": {
                "storage": {
                    "usedGB": 78.5,
                    "limitGB": 100
                },
                "apiCalls": {
                    "currentMonth": 12483,
                    "remaining": 7517
                }
                }
            },
            "orders": [
                {
                "orderId": "ord_1001",
                "date": "2026-12-01",
                "status": "delivered",
                "items": [
                    {
                    "sku": "LP-001",
                    "name": "Laptop",
                    "price": 899.99,
                    "quantity": 1
                    },
                    {
                    "sku": "MS-002",
                    "name": "Wireless Mouse",
                    "price": 24.99,
                    "quantity": 2
                    }
                ],
                "shipping": {
                    "carrier": "Royal Mail",
                    "trackingNumber": "RM123456789GB"
                }
                },
                {
                "orderId": "ord_1002",
                "date": "2026-12-05",
                "status": "processing",
                "items": [
                    {
                    "sku": "KB-101",
                    "name": "Mechanical Keyboard",
                    "price": 119.99,
                    "quantity": 1
                    }
                ]
                }
            ],
            "devices": [
                {
                "deviceId": "dev_a1",
                "type": "mobile",
                "os": {
                    "name": "Android",
                    "version": "15"
                },
                "lastSeen": "2026-12-07T19:42:00Z"
                },
                {
                "deviceId": "dev_b2",
                "type": "desktop",
                "os": {
                    "name": "Windows",
                    "version": "11"
                },
                "lastSeen": "2026-12-07T20:10:00Z"
                }
            ],
            "analytics": {
                "sessions": {
                "today": 5,
                "thisWeek": 23,
                "thisMonth": 87
                },
                "topPages": [
                {
                    "path": "/dashboard",
                    "views": 1520
                },
                {
                    "path": "/reports",
                    "views": 934
                }
                ]
            },
            "metadata": {
                "tags": ["premium", "beta-tester", "newsletter"],
                "customFields": {
                "source": "referral",
                "campaign": {
                    "id": "cmp_2026_winter",
                    "name": "Winter Promotion"
                }
                }
            }
        },
        author: userIds['gmharper'],
        createdAt: new Date(),
        updatedAt: new Date()
    }
];