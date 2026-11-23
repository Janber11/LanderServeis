// Dades extretes de la web landerserveis.com (preus amb IVA inclòs)
export const CATEGORIES = [
  {
    "id": "all",
    "label": "Totes"
  },
  {
    "id": "visita",
    "label": "Visita i temps"
  },
  {
    "id": "fuites",
    "label": "Fuites"
  },
  {
    "id": "aixetes",
    "label": "Aixetes i connexions"
  },
  {
    "id": "wc",
    "label": "WC i sanitaris"
  },
  {
    "id": "desaigües",
    "label": "Desaigües"
  },
  {
    "id": "segellats",
    "label": "Segellats"
  },
  {
    "id": "termos",
    "label": "Termos"
  },
  {
    "id": "muntatges",
    "label": "Muntatges"
  },
  {
    "id": "acabats",
    "label": "Acabats"
  },
  {
    "id": "altres",
    "label": "Altres"
  }
]

export const TARIFES = [
  {
    "cat": "visita",
    "title": "Visita i temps",
    "rows": [
      {
        "name": "Sortida + diagnòstic",
        "price": "71,39 €",
        "note": "Import mínim per visita"
      },
      {
        "name": "Hora addicional",
        "price": "72,60 €",
        "note": "Per fraccions de 30 min",
        "unit": "/h"
      }
    ]
  },
  {
    "cat": "fuites",
    "title": "Fuites",
    "rows": [
      {
        "name": "Reparació de fuita senzilla",
        "price": "143,99 €",
        "note": "Fuita accessible, sense obrir obra"
      },
      {
        "name": "Reparació de fuita complicada",
        "price": "204,49 €",
        "note": "Accés complex, sense obrir obra"
      },
      {
        "name": "Reparació de canonada vista",
        "price": "143,99 €",
        "note": "Tram accessible"
      },
      {
        "name": "Canvi de canonada multicapa",
        "price": "59,29 €",
        "note": "Mínim 2 m",
        "unit": "/m"
      },
      {
        "name": "Canvi de canonada de coure",
        "price": "66,55 €",
        "note": "Mínim 2 m",
        "unit": "/m"
      }
    ]
  },
  {
    "cat": "aixetes",
    "title": "Aixetes i connexions",
    "rows": [
      {
        "name": "Canvi d'aixeta",
        "price": "107,69 €",
        "note": "Aixeta no inclosa"
      },
      {
        "name": "Canvi de clau de pas",
        "price": "107,69 €",
        "note": "Clau no inclosa"
      },
      {
        "name": "Canvi de llatiguet o clau d'escaire",
        "price": "83,49 €",
        "note": "Per unitat"
      },
      {
        "name": "Instal·lació de rentadora o rentaplats",
        "price": "107,69 €",
        "note": "Amb preses existents"
      },
      {
        "name": "Instal·lació de punt d'aigua",
        "price": "192,39 €",
        "note": "Sense regates ni acabats"
      },
      {
        "name": "Instal·lació de reductor de pressió",
        "price": "180,29 €",
        "note": "Equip no inclòs"
      },
      {
        "name": "Instal·lació de vàlvula antiretorn",
        "price": "156,09 €"
      }
    ]
  },
  {
    "cat": "wc",
    "title": "WC i sanitaris",
    "rows": [
      {
        "name": "Reparació de cisterna",
        "price": "107,69 €",
        "note": "Peces segons necessitat"
      },
      {
        "name": "Canvi de mecanisme de cisterna",
        "price": "143,99 €",
        "note": "Mecanisme no inclòs"
      },
      {
        "name": "Canvi de WC",
        "price": "240,79 €",
        "note": "Sanitari no inclòs"
      },
      {
        "name": "Canvi de lavabo",
        "price": "204,49 €",
        "note": "Lavabo i aixeta no inclosos"
      },
      {
        "name": "Canvi de bidet",
        "price": "192,39 €",
        "note": "Bidet no inclòs"
      },
      {
        "name": "Desmuntatge i retirada de WC",
        "price": "131,89 €",
        "note": "Amb tancament de connexions"
      },
      {
        "name": "Desmuntatge i retirada de bidet",
        "price": "119,79 €",
        "note": "Amb anul·lació d'aigua i desaigua"
      }
    ]
  },
  {
    "cat": "desaigües",
    "title": "Desaigües",
    "rows": [
      {
        "name": "Canvi de sifó",
        "price": "95,59 €"
      },
      {
        "name": "Canvi de vàlvula o desaigua de pica",
        "price": "119,79 €"
      },
      {
        "name": "Canvi de vàlvula de banyera o dutxa",
        "price": "143,99 €",
        "note": "Accés convencional"
      },
      {
        "name": "Desembús manual de lavabo o pica",
        "price": "119,79 €",
        "note": "Sense desmuntatges complexos"
      },
      {
        "name": "Desembús manual de WC",
        "price": "143,99 €"
      },
      {
        "name": "Desembús manual de dutxa o banyera",
        "price": "143,99 €"
      },
      {
        "name": "Desembús de canonada",
        "price": "204,49 €",
        "note": "Eina manual o mecànica bàsica"
      }
    ]
  },
  {
    "cat": "segellats",
    "title": "Segellats",
    "rows": [
      {
        "name": "Renovació de segellat de banyera o dutxa",
        "price": "107,69 €",
        "note": "Retirem la silicona antiga i posem silicona sanitària nova",
        "tag": "Material inclòs"
      },
      {
        "name": "Segellat puntual (lavabo, pica, encimera)",
        "price": "95,59 €",
        "note": "Fins a 3 m lineals",
        "tag": "Material inclòs"
      }
    ]
  },
  {
    "cat": "termos",
    "title": "Termos",
    "rows": [
      {
        "name": "Substitució de termo",
        "price": "422,29 €",
        "note": "Termo no inclòs; retirada del vell inclosa. Ho valorem amb fotos abans"
      }
    ]
  },
  {
    "cat": "muntatges",
    "title": "Muntatges",
    "rows": [
      {
        "name": "Petit muntatge o fixació",
        "price": "107,69 €",
        "note": "Accessoris de bany, prestatges, mobles petits… fins a 1 h aprox."
      }
    ]
  },
  {
    "cat": "acabats",
    "title": "Acabats",
    "rows": [
      {
        "name": "Segellat o acabat després d'instal·lació",
        "price": "59,29 €",
        "note": "Petit acabat de la feina feta",
        "tag": "Material inclòs"
      },
      {
        "name": "Forat puntual o pas d'instal·lació",
        "price": "47,19 €",
        "note": "Segons gruix i suport"
      },
      {
        "name": "Massillat puntual",
        "price": "59,29 €",
        "note": "Deixa la zona preparada per pintar"
      },
      {
        "name": "Reparació puntual de paret",
        "price": "107,69 €",
        "note": "Morter, guix o massilla segons suport"
      },
      {
        "name": "Reposició de rajola puntual",
        "price": "83,49 €",
        "note": "Rajola no inclosa"
      },
      {
        "name": "Retirada de petit residu",
        "price": "47,19 €",
        "note": "Fins a 1 sac o un sanitari petit",
        "tag": "Material inclòs"
      }
    ]
  },
  {
    "cat": "altres",
    "title": "Altres",
    "rows": [
      {
        "name": "Informe tècnic i fotogràfic",
        "price": "107,69 €",
        "note": "Útil per a administradors i assegurances",
        "tag": "Material inclòs"
      },
      {
        "name": "Manteniment preventiu de l’habitatge",
        "price": "143,99 €",
        "note": "Revisió amb checklist",
        "tag": "Material inclòs"
      }
    ]
  }
]
