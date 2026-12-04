const originalTerms = [
    {
        "jahr": 2019,
        "termin": "HT",
        "luecke": true,
        "notizen": [
            {
                "id": "2019-I",
                "thema": "Wasserdesinfektion in Schwimmbädern"
            },
            {
                "id": "2019-II",
                "thema": "Anti-Aging-Produkte"
            }
        ]
    },
    {
        "jahr": 2019,
        "termin": "NT",
        "aufgaben": [
            {
                "id": "2019-NT-1",
                "kennung": "Aufgabe 1",
                "thema": "Distickstofftetraoxid",
                "heftseiten": "2–3",
                "teile": [
                    {
                        "teil": "1.3",
                        "kompetenz": "Die Einheit von Kc aus der Gasreaktion ableiten und Druck- und Temperatureffekte auf Lage und Konstante unterscheiden.",
                        "kapitel": [
                            "mwg",
                            "le-chatelier"
                        ],
                        "transfer": false,
                        "materialien": [
                            {
                                "angabe": "Gasgleichgewicht und thermodynamische Angaben · Teil 1.3 · PDF-S. 2"
                            }
                        ],
                        "blatt": 2
                    }
                ],
                "anlagen": [
                    "Anlage 1 · Periodensystem · PDF-S. 1 im separaten Anlagen-PDF",
                    "Anlage 3 · Thermodynamische Daten · PDF-S. 2 im separaten Anlagen-PDF"
                ]
            },
            {
                "id": "2019-NT-2",
                "kennung": "Aufgabe 2",
                "thema": "Kalkwasserprobe",
                "heftseiten": "4–5",
                "teile": [
                    {
                        "teil": "1.3 (zweiter Arbeitsauftrag)",
                        "kompetenz": "Eine beobachtete Trübung als Bildung eines schwer löslichen Salzes erklären und auf Reaktionsebene darstellen.",
                        "kapitel": [
                            "loeslichkeit"
                        ],
                        "transfer": true,
                        "materialien": [
                            {
                                "angabe": "Versuchsbeobachtung zur Kalkwasserprobe · Teil 1.3 · PDF-S. 5"
                            }
                        ],
                        "blatt": 5
                    }
                ],
                "anlagen": [
                    "Anlage 1 · Periodensystem · PDF-S. 1 im separaten Anlagen-PDF",
                    "Anlage 3 · Thermodynamische Daten · PDF-S. 2 im separaten Anlagen-PDF"
                ]
            }
        ]
    },
    {
        "jahr": 2020,
        "termin": "HT",
        "luecke": true,
        "notizen": [
            {
                "id": "2020-I",
                "thema": "Ammoniak"
            }
        ]
    },
    {
        "jahr": 2020,
        "termin": "NT",
        "aufgaben": [
            {
                "id": "2020-NT-1",
                "kennung": "Aufgabe 1",
                "thema": "Chemischer Wärmespeicher",
                "heftseiten": "2–3",
                "teile": [
                    {
                        "teil": "1.1 (zweiter Arbeitsauftrag)",
                        "kompetenz": "Die Stoffbilanz beim Laden eines umkehrbaren Wärmespeichers formulieren und gasförmige und feste Phasen kennzeichnen.",
                        "kapitel": [
                            "mwg"
                        ],
                        "transfer": true,
                        "materialien": [
                            {
                                "angabe": "Beschreibung des Aufladevorgangs · Teil 1.1 · PDF-S. 2"
                            }
                        ],
                        "blatt": 2
                    }
                ],
                "anlagen": [
                    "Anlage 1 · Periodensystem · PDF-S. 10",
                    "Anlage 4 · Thermodynamische Daten · PDF-S. 13"
                ]
            }
        ]
    },
    {
        "jahr": 2021,
        "termin": "HT",
        "aufgaben": [
            {
                "id": "2021-I",
                "kennung": "Aufgabe I",
                "thema": "Zusatzstoffe in der Lebensmitteltechnologie",
                "heftseiten": "2–3",
                "teile": [
                    {
                        "teil": "2.1 (Arbeitsaufträge 1–2)",
                        "kompetenz": "Die Stoffbilanz einer Esterbildung in einen Konzentrationsausdruck überführen.",
                        "kapitel": [
                            "grundlagen",
                            "mwg"
                        ],
                        "transfer": false,
                        "materialien": [
                            {
                                "angabe": "Angaben zum Fruchtester und seiner Synthese · Teil 2.1 · PDF-S. 3"
                            }
                        ],
                        "blatt": 3
                    },
                    {
                        "teil": "2.1 (dritter Arbeitsauftrag)",
                        "kompetenz": "Einen Eingriff begründen, der die Gleichgewichtsmenge des Esters verändert.",
                        "kapitel": [
                            "le-chatelier"
                        ],
                        "transfer": false,
                        "materialien": [
                            {
                                "angabe": "Angaben zum Fruchtester und seiner Synthese · Teil 2.1 · PDF-S. 3"
                            }
                        ],
                        "blatt": 3
                    },
                    {
                        "teil": "2.2",
                        "kompetenz": "Aus einer Zeitkurve Plateau und Gleichgewichtslage erschließen und die Stoffmengenbilanz vervollständigen.",
                        "kapitel": [
                            "grundlagen",
                            "mwg"
                        ],
                        "transfer": false,
                        "materialien": [
                            {
                                "angabe": "Stoffmengen-Zeit-Diagramm · Abb. 2 · PDF-S. 3"
                            },
                            {
                                "angabe": "Angaben zum Ansatz · Teil 2.2 · PDF-S. 3"
                            }
                        ],
                        "blatt": 3
                    }
                ],
                "anlagen": [
                    "Anlage 1 · Periodensystem · PDF-S. 16",
                    "Anlage 2 · Säurekonstanten · PDF-S. 17"
                ]
            }
        ]
    },
    {
        "jahr": 2021,
        "termin": "NT",
        "aufgaben": [
            {
                "id": "2021-NT-I",
                "kennung": "Aufgabe I",
                "thema": "Salpetersäure und Ammoniak",
                "heftseiten": "2–3",
                "teile": [
                    {
                        "teil": "1 (Arbeitsaufträge 1–3)",
                        "kompetenz": "Reaktionsstufen unterscheiden und Druck- sowie Temperaturinformationen in einem technischen Gasprozess auswerten. Verfahrenstransfer vom Haber-Bosch- zum Ostwald-Verfahren.",
                        "kapitel": [
                            "le-chatelier",
                            "haber-bosch"
                        ],
                        "transfer": true,
                        "materialien": [
                            {
                                "angabe": "Vereinfachte Verfahrensbeschreibung · Teil 1, Reaktionen A–C · PDF-S. 2"
                            }
                        ],
                        "blatt": 2
                    },
                    {
                        "teil": "2.1 (zweiter Arbeitsauftrag)",
                        "kompetenz": "Ein Massenwirkungsgesetz zu einer auswertbaren Konzentrationsbeziehung umformen und Näherungen erläutern.",
                        "kapitel": [
                            "mwg"
                        ],
                        "transfer": true,
                        "materialien": [
                            {
                                "angabe": "Angaben zur Ammoniumnitrat-Lösung · Teil 2.1 · PDF-S. 2"
                            }
                        ],
                        "blatt": 2
                    }
                ],
                "anlagen": [
                    "Anlage 1 · Periodensystem · PDF-S. 15",
                    "Anlage 2 · Säurekonstanten · PDF-S. 16"
                ]
            }
        ]
    },
    {
        "jahr": 2022,
        "termin": "HT",
        "aufgaben": [
            {
                "id": "2022-I",
                "kennung": "Aufgabe I",
                "thema": "Hydroxycarbonsäuren",
                "heftseiten": "2–3",
                "teile": [
                    {
                        "teil": "2 (erster Arbeitsauftrag)",
                        "kompetenz": "Die hydrolytische Rückreaktion der Esterbildung aus einer Strukturformel ableiten.",
                        "kapitel": [
                            "grundlagen"
                        ],
                        "transfer": false,
                        "materialien": [
                            {
                                "angabe": "Strukturformel des Salicylsäuremethylesters · Abb. 2 · PDF-S. 3"
                            }
                        ],
                        "blatt": 3
                    },
                    {
                        "teil": "2 (dritter Arbeitsauftrag)",
                        "kompetenz": "Bei fester Temperatur Änderungen der Zusammensetzung und der Kinetik von der Gleichgewichtskonstante unterscheiden.",
                        "kapitel": [
                            "mwg",
                            "le-chatelier"
                        ],
                        "transfer": false,
                        "materialien": [
                            {
                                "angabe": "Kontext der Esterhydrolyse und vorgegebene Temperaturbedingung · Teil 2 und Abb. 2 · PDF-S. 3"
                            }
                        ],
                        "blatt": 3
                    }
                ],
                "anlagen": [
                    "Anlage 1 · Periodensystem · PDF-S. 15"
                ]
            }
        ]
    },
    {
        "jahr": 2022,
        "termin": "NT",
        "aufgaben": [
            {
                "id": "2022-NT-I",
                "kennung": "Aufgabe I",
                "thema": "Zimtsäuremethylester",
                "heftseiten": "2–3",
                "teile": [
                    {
                        "teil": "2 (erster und dritter Arbeitsauftrag)",
                        "kompetenz": "Die Veresterung bilanzieren und aus einer Probenmessung die Stoffmengen im Gesamtansatz bei Gleichgewicht erschließen.",
                        "kapitel": [
                            "grundlagen",
                            "mwg"
                        ],
                        "transfer": true,
                        "materialien": [
                            {
                                "angabe": "Strukturformel und Ansatz- sowie Titrationsdaten · Abb. 1 und Teil 2 · PDF-S. 2"
                            },
                            {
                                "angabe": "Periodensystem für die molare Masse · Anlage 1 · PDF-S. 12"
                            }
                        ],
                        "blatt": 2
                    }
                ],
                "anlagen": [
                    "Anlage 1 · Periodensystem · PDF-S. 12"
                ]
            },
            {
                "id": "2022-NT-III",
                "kennung": "Aufgabe III",
                "thema": "Acrylnitril und Kunststoffe",
                "heftseiten": "6–7",
                "teile": [
                    {
                        "teil": "2.2",
                        "kompetenz": "Eine technische Gasreaktion bilanzieren und Maßnahmen zur Ausbeutesteigerung am Gleichgewichtsmodell begründen. Verfahrenstransfer zum SOHIO-Verfahren.",
                        "kapitel": [
                            "le-chatelier",
                            "haber-bosch"
                        ],
                        "transfer": true,
                        "materialien": [
                            {
                                "angabe": "Strukturformel des Acrylnitrils · Abb. 2 bei Teil 2.1 · PDF-S. 6"
                            },
                            {
                                "angabe": "Angaben zum Verfahren und zur Reaktionsenthalpie · Teil 2.2 · PDF-S. 7"
                            }
                        ],
                        "blatt": 7
                    }
                ],
                "anlagen": []
            }
        ]
    },
    {
        "jahr": 2023,
        "termin": "HT",
        "aufgaben": [
            {
                "id": "2023-I",
                "kennung": "Aufgabe I",
                "thema": "Pikrinsäure",
                "heftseiten": "2–3",
                "teile": [
                    {
                        "teil": "1",
                        "kompetenz": "Farbbeobachtungen mit dem Konzentrationsausdruck und der Reaktion auf Stoffzugabe oder Erwärmung verbinden.",
                        "kapitel": [
                            "mwg",
                            "le-chatelier"
                        ],
                        "transfer": false,
                        "materialien": [
                            {
                                "angabe": "Reaktionsgleichung, Farbzuordnung und Versuche A–C · Einleitung und Teil 1 · PDF-S. 2"
                            }
                        ],
                        "blatt": 2
                    }
                ],
                "anlagen": [
                    "Anlage 1 · Periodensystem · PDF-S. 14"
                ]
            },
            {
                "id": "2023-IV",
                "kennung": "Aufgabe IV",
                "thema": "Alkali- und Erdalkalimetalle",
                "heftseiten": "9–10",
                "teile": [
                    {
                        "teil": "2.2",
                        "kompetenz": "Bei einer Fällungstitration Ionenbestand, Verbrauch und Leitfähigkeit zusammen auswerten.",
                        "kapitel": [
                            "loeslichkeit"
                        ],
                        "transfer": true,
                        "materialien": [
                            {
                                "angabe": "Fällungsgleichung und Titrationsdaten · Teil 2.2 · PDF-S. 10"
                            },
                            {
                                "angabe": "Leitfähigkeitsdiagramm · Abb. 2 · PDF-S. 10"
                            }
                        ],
                        "blatt": 10
                    }
                ],
                "anlagen": [
                    "Anlage 3 · Elektrodenpotenziale · PDF-S. 16"
                ]
            }
        ]
    },
    {
        "jahr": 2023,
        "termin": "NT",
        "aufgaben": []
    },
    {
        "jahr": 2024,
        "termin": "HT",
        "aufgaben": [
            {
                "id": "2024-I",
                "kennung": "Aufgabe I",
                "thema": "Kohlenstoffdioxid",
                "heftseiten": "2–3",
                "teile": [
                    {
                        "teil": "1.1 (vierter Arbeitsauftrag)",
                        "kompetenz": "Eine Änderung der Gasphase entlang gekoppelter Gleichgewichte bis zur pH-Wirkung verfolgen.",
                        "kapitel": [
                            "le-chatelier"
                        ],
                        "transfer": true,
                        "materialien": [
                            {
                                "angabe": "Reaktionsgleichungen A–C und Phasenangaben · Teil 1.1 · PDF-S. 2"
                            }
                        ],
                        "blatt": 2
                    },
                    {
                        "teil": "2 (Arbeitsaufträge 1–2)",
                        "kompetenz": "Eine reversible Wasserstoffspeicherung bilanzieren und den Einfluss von Druck und Temperatur auf die Rückgewinnung begründen.",
                        "kapitel": [
                            "le-chatelier"
                        ],
                        "transfer": false,
                        "materialien": [
                            {
                                "angabe": "Strukturen und Energierichtung der Wasserstoffspeicherung · Abb. 2 · PDF-S. 3"
                            }
                        ],
                        "blatt": 3
                    }
                ],
                "anlagen": [
                    "Anlage 1 · Periodensystem · PDF-S. 11"
                ]
            }
        ]
    },
    {
        "jahr": 2024,
        "termin": "NT",
        "aufgaben": [
            {
                "id": "2024-NT-I",
                "kennung": "Aufgabe I",
                "thema": "Salpetersäure",
                "heftseiten": "2–3",
                "teile": [
                    {
                        "teil": "2.2 (zweiter Arbeitsauftrag)",
                        "kompetenz": "Aus der Bilanz der Gasstoffmengen und der Energierichtung auf Ausbeuteänderungen schließen. Verfahrenstransfer zum Ostwald-Verfahren.",
                        "kapitel": [
                            "le-chatelier",
                            "haber-bosch"
                        ],
                        "transfer": true,
                        "materialien": [
                            {
                                "angabe": "Gasreaktion und Reaktionsenthalpie der Stufe · Teil 2.2 · PDF-S. 2"
                            }
                        ],
                        "blatt": 2
                    }
                ],
                "anlagen": [
                    "Anlage 1 · Periodensystem · PDF-S. 11",
                    "Anlage 4 · Thermodynamische Daten · PDF-S. 14"
                ]
            }
        ]
    }
];
