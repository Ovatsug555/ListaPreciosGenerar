// Simulación de base de datos de ropa con precios
const ropa ={
    "811543025": {
        "nombre": "MUSCULOSA SERENA",
        "precio": 74100
    },
    "811543026": {
        "nombre": "MUSCULOSA LIRIO",
        "precio": 73700
    },
    "811543027": {
        "nombre": "MONO CLARITA",
        "precio": 161800
    },
    "811543028": {
        "nombre": "VESTIDO ALEGRA",
        "precio": 132200
    },
    "811543029": {
        "nombre": "MONO SOLEADO",
        "precio": 147400
    },
    "811543030": {
        "nombre": "MONO SOLEADO LINO",
        "precio": 144800
    },
    "811543031": {
        "nombre": "CAMISA ALALI",
        "precio": 90000
    },
    "811543032": {
        "nombre": "BLUSA MARIA",
        "precio": 59400
    },
    "811166068": {
        "nombre": "BLUSA MICAELA",
        "precio": 30750
    },
    "811166069": {
        "nombre": "VESTIDO CLARA",
        "precio": 81500
    },
    "811149001": {
        "nombre": "BLUSA ANGELADA PLUMETI",
        "precio": 72900
    },
    "811160000": {
        "nombre": "CHALECO AZALEA ESPIGA",
        "precio": 135000
    },
    "811142002": {
        "nombre": "REMERON ARANDANO",
        "precio": 2650
    },
    "811142003": {
        "nombre": "BLUSA ARCE MANGA RANGLAN",
        "precio": 7990
    },
    "811142004": {
        "nombre": "BLUSA OLMO MANGA 3/4",
        "precio": 8400
    },
    "811142005": {
        "nombre": "BLUSA LAVANDA MANGA CORTA",
        "precio": 8280
    },
    "811142006": {
        "nombre": "VESTIDO EMMA",
        "precio": 3750
    },
    "811142007": {
        "nombre": "MONO QUEJIGO",
        "precio": 5960
    },
    "811142008": {
        "nombre": "BLUSA CANDELA",
        "precio": 76600
    },
    "811142009": {
        "nombre": "CAMISA LUISINA",
        "precio": 69500
    },
    "811143001": {
        "nombre": "SACO CORTO CRUZADO ESMERALDA",
        "precio": 151500
    },
    "913533000": {
        "nombre": "CHALECO ANIZ NIÑO JERSEY PIEL",
        "precio": 4790
    },
    "443122000": {
        "nombre": "PANTUFLA HOMBRE NEW TELA",
        "precio": 2330
    },
    "442173000": {
        "nombre": "PAÑUELO PELEGRINI 0,87X,087 HOMBRE",
        "precio": 340
    },
    "413122003": {
        "nombre": "CAMPERA RAMALLO GROO",
        "precio": 20300
    },
    "413122005": {
        "nombre": "CHALECO CAZADOR CIPRES (GROO)",
        "precio": 11380
    },
    "413122006": {
        "nombre": "CHALECO CAZADOR EPUYEN",
        "precio": 126900
    },
    "812102000": {
        "nombre": "FALDA JAZMIN",
        "precio": 73200
    },
    "812102001": {
        "nombre": "FALDA CLEMENTINA",
        "precio": 73300
    },
    "811148021": {
        "nombre": "BLUSA TULIPAN",
        "precio": 69900
    },
    "413122007": {
        "nombre": "CAMPERA SIMON",
        "precio": 149000
    },
    "413122008": {
        "nombre": "CHAQUETA PALERMO",
        "precio": 125000
    },
    "413122009": {
        "nombre": "CHAQUETA USPALLATA BULL",
        "precio": 157500
    },
    "413122010": {
        "nombre": "PARKA ROCA",
        "precio": 170000
    },
    "413122011": {
        "nombre": "CHALECO REVERSIBLE CHUBUT",
        "precio": 128600
    },
    "413122012": {
        "nombre": "CHALECO CAZADOR EPUYEN",
        "precio": 144000
    },
    "412543000": {
        "nombre": "PANTALÓN EL DORADILLO",
        "precio": 106900
    },
    "412543001": {
        "nombre": "BERMUDA ORESTE LINO",
        "precio": 90700
    },
    "413101002": {
        "nombre": "CHALECO ACEBAL REVERSIBLE",
        "precio": 160500
    },
    "413101003": {
        "nombre": "PARKA GLACIAR HOMBRE GABARDINA",
        "precio": 19000
    },
    "413101004": {
        "nombre": "CAMISACO JARAMILLO GABARDINA C/VIYELA",
        "precio": 4900
    },
    "413101005": {
        "nombre": "CAMISACO JARAMILLO ANTI/DESGARRO",
        "precio": 1500
    },
    "413101007": {
        "nombre": "CAMPERA RAMALLO GABARDINA",
        "precio": 145000
    },
    "413101008": {
        "nombre": "CHALECO CUYO  REVERSIBLE GABARDINA",
        "precio": 1450
    },
    "413101011": {
        "nombre": "CAMPERA COLORADO GABARDINA",
        "precio": 1660
    },
    "413101012": {
        "nombre": "CHALECO PESCADOR ABEDUL (GABARDINA)",
        "precio": 27030
    },
    "413101013": {
        "nombre": "CHALECO CAZADOR CIPRES (GABARDINA)",
        "precio": 19800
    },
    "413101015": {
        "nombre": "PARKA HOMBRE GABARDINA",
        "precio": 4650
    },
    "413101016": {
        "nombre": "CHAQUETA ANDES GABARDINA",
        "precio": 140000
    },
    "413101017": {
        "nombre": "CAMPERA RAMALLO GABARDINA C/ GUATA",
        "precio": 7630
    },
    "413101018": {
        "nombre": "CHAQUETA INKA GABARDINA VERANO",
        "precio": 16470
    },
    "413101019": {
        "nombre": "PARKA AIKEN GABARDINA",
        "precio": 18600
    },
    "413101020": {
        "nombre": "CHAQUETA CON CARTERON TIMBÓ  NUEVO",
        "precio": 16060
    },
    "413101021": {
        "nombre": "CAMISACO ALBARILLO",
        "precio": 58200
    },
    "413101022": {
        "nombre": "CAMPERA RAMALLO VERANO",
        "precio": 158500
    },
    "413101023": {
        "nombre": "CHALECO ACEBAL VERANO",
        "precio": 57940
    },
    "413101025": {
        "nombre": "CAZADORA RIO NEGRO",
        "precio": 35760
    },
    "413101026": {
        "nombre": "SAFARI LOS ANDES",
        "precio": 122800
    },
    "413101027": {
        "nombre": "CAMPERA TUCUMAN",
        "precio": 143600
    },
    "413101029": {
        "nombre": "CHAQUETA BENJAMIN",
        "precio": 74300
    },
    "413101028": {
        "nombre": "SAFARI ALTARES",
        "precio": 79200
    },
    "413101030": {
        "nombre": "CHAQUETA IGNACIO",
        "precio": 73000
    },
    "413102000": {
        "nombre": "CAMPERA TUCUMAN",
        "precio": 158500
    },
    "413102001": {
        "nombre": "CHALECO REVERSIBLE CHUBUT",
        "precio": 143900
    },
    "413106038": {
        "nombre": "CAMPERA SIMON",
        "precio": 185000
    },
    "413106039": {
        "nombre": "CAMPERA CARANDAY",
        "precio": 229500
    },
    "413106041": {
        "nombre": "CAMPARA MISIONES HOMBRE",
        "precio": 220000
    },
    "413106033": {
        "nombre": "PARKA AIKEN COATING SUEDE// NEW",
        "precio": 117400
    },
    "413106034": {
        "nombre": "CHAQUETA AMAICHA",
        "precio": 160900
    },
    "413106035": {
        "nombre": "CAMPERA TUCUMAN GAMUZADA",
        "precio": 154700
    },
    "413106036": {
        "nombre": "CHAQUETA USPALLATA PILOTIN",
        "precio": 159400
    },
    "413106016": {
        "nombre": "PARKA AIKEN COATING SUEDE// NEW",
        "precio": 46250
    },
    "413106017": {
        "nombre": "CHALECO NUEVO ANKALLI NYLON RAINY COATINGS",
        "precio": 20900
    },
    "413106018": {
        "nombre": "CHALECO NUEVO ANKALLI NYLON RAINY",
        "precio": 20400
    },
    "413106020": {
        "nombre": "CHALECO PARAISO REVERSIBLE",
        "precio": 125000
    },
    "413106021": {
        "nombre": "CHALECO INFLABLE EBANO",
        "precio": 88600
    },
    "413106022": {
        "nombre": "CHALECO LEÑADOR REVERSIBLE",
        "precio": 19800
    },
    "413106023": {
        "nombre": "BOMBER CALAFATE",
        "precio": 26880
    },
    "413106024": {
        "nombre": "INFLABLE NEUQUEN CON CAPUCHA",
        "precio": 40480
    },
    "413106025": {
        "nombre": "CAMPERA COLON",
        "precio": 79700
    },
    "413106026": {
        "nombre": "CHALECO COLON",
        "precio": 66200
    },
    "413106027": {
        "nombre": "GABAN IGUAZU",
        "precio": 73240
    },
    "413134000": {
        "nombre": "CHAQUETA EL CERRO",
        "precio": 471800
    },
    "413134003": {
        "nombre": "CAMPERA TANDIL",
        "precio": 460000
    },
    "413134004": {
        "nombre": "CAMPERA ARECO",
        "precio": 459300
    },
    "413134005": {
        "nombre": "CHALECO MADARIAGA",
        "precio": 484500
    },
    "413142000": {
        "nombre": "BOMBER CASTAÑO (NYLON)",
        "precio": 2640
    },
    "413142001": {
        "nombre": "ROMPEVIENTO JACARANDÁ",
        "precio": 98200
    },
    "413142002": {
        "nombre": "CHALECO PALMIRA NYLON",
        "precio": 72000
    },
    "413142003": {
        "nombre": "PARKA MEMORY",
        "precio": 9500
    },
    "413142004": {
        "nombre": "CAMPERA ESPINO INFLABLE NYLON",
        "precio": 8100
    },
    "413142005": {
        "nombre": "CAMPERA INFLABLE ESPINO MICROFIBRA",
        "precio": 32780
    },
    "413142006": {
        "nombre": "CHALECO COLON NUEVO",
        "precio": 145000
    },
    "413142007": {
        "nombre": "ROMPEVIENTO TALACASTO",
        "precio": 154400
    },
    "413142008": {
        "nombre": "CHALECO USPALLATA",
        "precio": 151900
    },
    "413143001": {
        "nombre": "TRENCH LENGA HOMBRE PAÑO",
        "precio": 191200
    },
    "413134001": {
        "nombre": "CHAQUETA URITORCO",
        "precio": 432800
    },
    "413134002": {
        "nombre": "CAMPERA PAMPEANA",
        "precio": 597500
    },
    "413143002": {
        "nombre": "SACO ARTURO",
        "precio": 144200
    },
    "413143003": {
        "nombre": "TAPADO LENGA",
        "precio": 173700
    },
    "413152000": {
        "nombre": "CHALECO CUYO DE RIPSTOP",
        "precio": 4800
    },
    "413152002": {
        "nombre": "CHALECO ACEBAL RIP STOP CAMUFLADO",
        "precio": 4800
    },
    "413154000": {
        "nombre": "CHALECO ACEBAL SIMIL GAMUZA",
        "precio": 20950
    },
    "413154001": {
        "nombre": "CAMPERA CLÁSICA CUELLO LANA SIMIL GAMUZA",
        "precio": 4500
    },
    "413518000": {
        "nombre": "CHALECO CAZADOR EPUYEN",
        "precio": 105900
    },
    "413543000": {
        "nombre": "CAMISACO EL DORADILLO",
        "precio": 103100
    },
    "412101128": {
        "nombre": "BERMUDA ORESTE",
        "precio": 79000
    },
    "412122011": {
        "nombre": "CARGO CHASCOMUS",
        "precio": 105000
    },
    "411631134": {
        "nombre": "CAMPERA RAMALLO CLASICA CON CIERRE C.VAC",
        "precio": 6200
    },
    "411633134": {
        "nombre": "CAMPERA RAMALLO H.C.SEMITERM.",
        "precio": 111320
    },
    "411711134": {
        "nombre": "CHALECO ACEBAL H.REVERSIBLE",
        "precio": 57940
    },
    "411134001": {
        "nombre": "PANTUFLA H.C.VACUNO",
        "precio": 51990
    },
    "412506017": {
        "nombre": "JOGGER HOMBRE RENATO",
        "precio": 82500
    },
    "811122232": {
        "nombre": "CAMISA RAQUEL",
        "precio": 52500
    },
    "811122233": {
        "nombre": "BLUSA ELENA",
        "precio": 30000
    },
    "811122234": {
        "nombre": "CAMISA BERNARDITA",
        "precio": 57200
    },
    "811122303": {
        "nombre": "CAMISA BRISA",
        "precio": 69500
    },
    "811122304": {
        "nombre": "CAMISA ORQUIDEA PLISADA",
        "precio": 79500
    },
    "811122305": {
        "nombre": "CAMISA OLGA VOILE",
        "precio": 59500
    },
    "811124034": {
        "nombre": "BLUSA AMARANTO",
        "precio": 64000
    },
    "811124035": {
        "nombre": "BLUSA MALENA RAYADA",
        "precio": 76800
    },
    "811124036": {
        "nombre": "CAMISOLA JULIETA RAYADA",
        "precio": 104200
    },
    "811134001": {
        "nombre": "MUSCULOSA MUNA",
        "precio": 199000
    },
    "811139114": {
        "nombre": "BLUSA OLMO",
        "precio": 29650
    },
    "811139115": {
        "nombre": "MUSCULOSA LAUREANA",
        "precio": 9640
    },
    "811139116": {
        "nombre": "MUSCULOSA NADIA",
        "precio": 32000
    },
    "811122162": {
        "nombre": "CAMISOLA VERBENA BRODERIE",
        "precio": 132300
    },
    "811122206": {
        "nombre": "BLUSA BAHIA",
        "precio": 32850
    },
    "811122207": {
        "nombre": "BLUSA MACARENA",
        "precio": 53200
    },
    "811122208": {
        "nombre": "CAMISA MARISA",
        "precio": 52200
    },
    "811122210": {
        "nombre": "CAMISOLA JULIETA",
        "precio": 66700
    },
    "811122211": {
        "nombre": "MONO LARGO SELENA",
        "precio": 159000
    },
    "811122209": {
        "nombre": "CAMISOLA JULIETA",
        "precio": 110500
    },
    "811122212": {
        "nombre": "VESTIDO JOSEFINA",
        "precio": 93200
    },
    "811122275": {
        "nombre": "CHALECO VENUS BULL",
        "precio": 105000
    },
    "811122276": {
        "nombre": "CHALECO VENUS DENIM",
        "precio": 105000
    },
    "811122277": {
        "nombre": "CAMISA OLIVOS CORDEROY",
        "precio": 110000
    },
    "811122279": {
        "nombre": "REMERA LUCIANA",
        "precio": 85000
    },
    "811122280": {
        "nombre": "CAMISA ORQUIDEA",
        "precio": 120000
    },
    "811122281": {
        "nombre": "CAMISA ORQUIDEA RAYADA",
        "precio": 93500
    },
    "811122282": {
        "nombre": "MONO CAMILA DENIM",
        "precio": 165000
    },
    "811122259": {
        "nombre": "BLUSA MARINA BRODERIE",
        "precio": 77800
    },
    "811122260": {
        "nombre": "MUSCULOSA SERENA BRODERIE",
        "precio": 72100
    },
    "811122261": {
        "nombre": "BLUSA MICAELA",
        "precio": 77500
    },
    "811106270": {
        "nombre": "MUSCULOSA ROMA",
        "precio": 64500
    },
    "811106271": {
        "nombre": "MUSCULOSA CLAROMECO",
        "precio": 65500
    },
    "811122262": {
        "nombre": "CAMISOLA VERBENA",
        "precio": 50400
    },
    "811106272": {
        "nombre": "CAMISOLA SELVA",
        "precio": 111900
    },
    "811106273": {
        "nombre": "MONO LUNA",
        "precio": 113900
    },
    "811106291": {
        "nombre": "POLERA CLOE",
        "precio": 68000
    },
    "811106292": {
        "nombre": "MUSCULOSA FRANCISCA",
        "precio": 49500
    },
    "811106293": {
        "nombre": "REMERA NARCISA",
        "precio": 49500
    },
    "811106294": {
        "nombre": "BLUSA FLORENCIA",
        "precio": 59500
    },
    "811106295": {
        "nombre": "CAMISA CAMELIA",
        "precio": 59500
    },
    "811106280": {
        "nombre": "CHALECO AZALEA NAPALIZADO",
        "precio": 240000
    },
    "811106281": {
        "nombre": "CHALECO AZALEA SUEDE",
        "precio": 125000
    },
    "811106282": {
        "nombre": "REMERA BEGONIA",
        "precio": 58500
    },
    "811106283": {
        "nombre": "MUSCULOSA AMAPOLA",
        "precio": 56000
    },
    "811106284": {
        "nombre": "REMERA LUCIANA PELO DE MONO",
        "precio": 79500
    },
    "811106285": {
        "nombre": "BLUSA ROSA",
        "precio": 91000
    },
    "811106286": {
        "nombre": "CAMISA CALA",
        "precio": 10500
    },
    "811106287": {
        "nombre": "CAMISA CLAVEL",
        "precio": 90000
    },
    "811106288": {
        "nombre": "CAMISA NARCISO",
        "precio": 105000
    },
    "811106289": {
        "nombre": "CAMISA MALVA",
        "precio": 120000
    },
    "811106266": {
        "nombre": "BLUSA CINTIA",
        "precio": 56500
    },
    "811106267": {
        "nombre": "BLUSA CARMELA",
        "precio": 55100
    },
    "811106231": {
        "nombre": "MONO AMANKAYA",
        "precio": 88900
    },
    "811106232": {
        "nombre": "MONO CORTO MERLINA",
        "precio": 65000
    },
    "811106233": {
        "nombre": "MONO CORTO MERLINA",
        "precio": 62000
    },
    "811106234": {
        "nombre": "MUSCULOSA MORA",
        "precio": 25300
    },
    "811106235": {
        "nombre": "MUSCULOSA MORA",
        "precio": 27900
    },
    "811106236": {
        "nombre": "TUNICA MARGARITA",
        "precio": 50300
    },
    "811106237": {
        "nombre": "VESTIDO ALEXIA",
        "precio": 61800
    },
    "811106238": {
        "nombre": "VESTIDO ALEXIA",
        "precio": 37600
    },
    "811106239": {
        "nombre": "VESTIDO JORGELINA",
        "precio": 82000
    },
    "811106240": {
        "nombre": "VESTIDO ROMA",
        "precio": 88000
    },
    "811106225": {
        "nombre": "VESTIDO CAMILA",
        "precio": 29560
    },
    "811106226": {
        "nombre": "BLUSA BEGOÑA",
        "precio": 65500
    },
    "811106223": {
        "nombre": "VESTIDO ISABEL",
        "precio": 55900
    },
    "811106224": {
        "nombre": "VESTIDO PETUNIA",
        "precio": 26680
    },
    "811106227": {
        "nombre": "BLUSA GRETA",
        "precio": 22770
    },
    "811106228": {
        "nombre": "BLUSA ROSAURA",
        "precio": 30720
    },
    "811106149": {
        "nombre": "BLUSA RITA RT",
        "precio": 8520
    },
    "811106150": {
        "nombre": "BLUSA RAQUEL RV",
        "precio": 24330
    },
    "811106151": {
        "nombre": "BLUSA RAQUEL RT",
        "precio": 8640
    },
    "811106152": {
        "nombre": "CAMISOLA AIKA RV",
        "precio": 9990
    },
    "811106153": {
        "nombre": "VESTIDO FELISA RV",
        "precio": 25000
    },
    "811106154": {
        "nombre": "VESTIDO FELISA RT",
        "precio": 12720
    },
    "811106155": {
        "nombre": "BLUSA ELIANA RV",
        "precio": 8160
    },
    "811106156": {
        "nombre": "BLUSA ELIANA RT",
        "precio": 7990
    },
    "811106157": {
        "nombre": "REMERON ALICIA RV",
        "precio": 6960
    },
    "811106158": {
        "nombre": "REMERON ALICIA RT",
        "precio": 7080
    },
    "811106159": {
        "nombre": "CAMISOLA ISADORA RV",
        "precio": 8160
    },
    "811106160": {
        "nombre": "CAMISOLA ISADORA RT",
        "precio": 8160
    },
    "811106161": {
        "nombre": "MONO CARMELA RT",
        "precio": 13680
    },
    "811106162": {
        "nombre": "MONO CARMELA RV",
        "precio": 13440
    },
    "811106163": {
        "nombre": "VESTIDO LARGO CAMISERO LOLA RV",
        "precio": 20500
    },
    "811106164": {
        "nombre": "BLUSA ARCE RT",
        "precio": 5990
    },
    "811106165": {
        "nombre": "BLUSA OLMO",
        "precio": 32100
    },
    "811106166": {
        "nombre": "BLUSA LAVANDA RT",
        "precio": 5990
    },
    "811106167": {
        "nombre": "CAMISOLA AIKA RT",
        "precio": 9990
    },
    "811106168": {
        "nombre": "VESTIDO LARGO CAMISERO LOLA RT",
        "precio": 13920
    },
    "811106090": {
        "nombre": "BLUSA ARCE",
        "precio": 8400
    },
    "811106091": {
        "nombre": "BLUSA OLMO MANGA 3/4",
        "precio": 8880
    },
    "811106092": {
        "nombre": "BLUSA LAVANDA MANGA CORTA",
        "precio": 8640
    },
    "811106093": {
        "nombre": "VESTIDO ELEONORA SATEN",
        "precio": 15960
    },
    "811106094": {
        "nombre": "VESTIDO ELEONORA RAYON",
        "precio": 16680
    },
    "811106095": {
        "nombre": "VESTIDO ELEONORA CREPPE",
        "precio": 16680
    },
    "811106096": {
        "nombre": "      VESTIDO JUSTINA (CRUZADO) CREPE",
        "precio": 18000
    },
    "811106097": {
        "nombre": "VESTIDO JUSTINA (CRUZADO) SATEN",
        "precio": 16560
    },
    "811106098": {
        "nombre": "      VESTIDO JUSTINA (CRUZADO) RAYON",
        "precio": 17280
    },
    "811106099": {
        "nombre": "VESTIDO REMANSO",
        "precio": 11040
    },
    "811106100": {
        "nombre": "VESTIDO AMAPOLA (DOBLE CREPPE)",
        "precio": 14160
    },
    "811106101": {
        "nombre": "VESTIDO ANASTASIA (MANGA CAMPANA) SATEN",
        "precio": 13420
    },
    "811106102": {
        "nombre": "VESTIDO ANASTASIA (MANGA CAMPANA) RAYON",
        "precio": 13890
    },
    "811106103": {
        "nombre": "VESTIDO LARGO ENRIQUETA CREPPE",
        "precio": 16080
    },
    "811106104": {
        "nombre": "VESTIDO LARGO ENRIQUETA RAYON",
        "precio": 18480
    },
    "811106105": {
        "nombre": "  VESTIDO LARGO ENRIQUETA FANTASIA",
        "precio": 12220
    },
    "811106106": {
        "nombre": "MUSCULOSA HELENA (CONJUNTO HELENA) LINO",
        "precio": 7850
    },
    "811106107": {
        "nombre": "MUSCULOSA HELENA (CONJUNTO HELENA) SATEN",
        "precio": 7680
    },
    "811106108": {
        "nombre": "BLUSA FILOMENA",
        "precio": 9240
    },
    "811106109": {
        "nombre": "MUSCULOSA ALBA CON FRUNCE",
        "precio": 9340
    },
    "811106110": {
        "nombre": "MUSCULOSA REGINA( TIRA EN ESCOTE)",
        "precio": 7680
    },
    "811106111": {
        "nombre": "MUSCULOSA TERESA ( BASICA) SATEN",
        "precio": 7990
    },
    "811106112": {
        "nombre": "MUSCULOSA TERESA ( BASICA) LINO",
        "precio": 8640
    },
    "811106113": {
        "nombre": "MUSCULOSA RENATA ( AMPLIA) SATEN",
        "precio": 8400
    },
    "811106114": {
        "nombre": "MUSCULOSA RENATA ( AMPLIA) RAYADA",
        "precio": 8640
    },
    "811106115": {
        "nombre": "VESTIDO ELEONORA VOILE FLOW",
        "precio": 15960
    },
    "811106116": {
        "nombre": "VESTIDO JUSTINA (CRUZADO) VOILE FLOW",
        "precio": 16560
    },
    "811106117": {
        "nombre": "VESTIDO ANASTASIA (MANGA CAMPANA) VOILE FLOW",
        "precio": 13420
    },
    "811106118": {
        "nombre": "MUSCULOSA HELENA (CONJUNTO HELENA) VOILE FLOW",
        "precio": 7680
    },
    "811106119": {
        "nombre": "BLUSA FILOMENA VOILE FLOW",
        "precio": 9240
    },
    "811106120": {
        "nombre": "MUSCULOSA ALBA CON FRUNCE VOILE FLOW",
        "precio": 9340
    },
    "811106121": {
        "nombre": "MUSCULOSA REGINA( TIRA EN ESCOTE) VOILE FLOW",
        "precio": 7680
    },
    "811106122": {
        "nombre": "MUSCULOSA TERESA ( BASICA) VOILE FLOW",
        "precio": 7990
    },
    "811106123": {
        "nombre": "MUSCULOSA RENATA ( AMPLIA) VOILE FLOW",
        "precio": 8400
    },
    "811106058": {
        "nombre": "MUSCULOSA C NEWÉN SIMIL/PTO ROMA",
        "precio": 2820
    },
    "811101001": {
        "nombre": "CAMISA ROSARIO M.COMB.GABARD.",
        "precio": 1800
    },
    "811106144": {
        "nombre": "PONCHO OLGA",
        "precio": 8640
    },
    "811106145": {
        "nombre": "PONCHO OLGA",
        "precio": 8880
    },
    "811106146": {
        "nombre": "BLUSA AGATA",
        "precio": 6940
    },
    "811106147": {
        "nombre": "BLUSA AGATA RT",
        "precio": 6990
    },
    "811106148": {
        "nombre": "BLUSA RITA RV",
        "precio": 52800
    },
    "811106229": {
        "nombre": "BLUSA ANAHI",
        "precio": 30000
    },
    "811106186": {
        "nombre": "BLUSA ARCE FANTASIA",
        "precio": 17300
    },
    "811106187": {
        "nombre": "BLUSA OLMO FANTASIA",
        "precio": 8990
    },
    "811106188": {
        "nombre": "MUSCULOSA LUISINA FANTASIA",
        "precio": 8880
    },
    "811106189": {
        "nombre": "MUSCULOSA AVA FANTASIA",
        "precio": 32500
    },
    "811106185": {
        "nombre": "BLUSA ARCE",
        "precio": 39900
    },
    "811106190": {
        "nombre": "MUSCULOSA LUISINA",
        "precio": 22100
    },
    "811106191": {
        "nombre": "VESTIDO ALEXIA FANTASIA",
        "precio": 20660
    },
    "811106192": {
        "nombre": "VESTIDO BRUNILDA",
        "precio": 38500
    },
    "811106193": {
        "nombre": "VESTIDO FILIPA",
        "precio": 30000
    },
    "811106194": {
        "nombre": "VESTIDO FILIPA FANTASIA",
        "precio": 19970
    },
    "811106195": {
        "nombre": "VESTIDO ROMA FANTASIA",
        "precio": 23400
    },
    "811104013": {
        "nombre": "CAMISA OLIVOS",
        "precio": 96400
    },
    "811104014": {
        "nombre": "CAMISA ROSARIO",
        "precio": 94100
    },
    "411101001": {
        "nombre": "CAMPERA RAMALLO H.COMB.GABARD.",
        "precio": 90000
    },
    "411106112": {
        "nombre": "CAMISA DONATO",
        "precio": 125900
    },
    "411106113": {
        "nombre": "CAMPERA SIMON LIVIANA",
        "precio": 174600
    },
    "411106114": {
        "nombre": "CAMISACO ANTONIO",
        "precio": 180000
    },
    "411122210": {
        "nombre": "CAMISA ARRAYAN BULL",
        "precio": 93600
    },
    "411122101": {
        "nombre": "REMERA POLO BERUTI RAY. H.M/C",
        "precio": 670
    },
    "411122102": {
        "nombre": "REMERA POLO PASTEUR RAY. H.M/C",
        "precio": 670
    },
    "411118001": {
        "nombre": "BUZO CHUCUL C/CAPUCHA H.",
        "precio": 7060
    },
    "411118002": {
        "nombre": "BUZO RUSTICO EL PERDIDO",
        "precio": 1600
    },
    "411118003": {
        "nombre": "REMERA POLO LOZADA H.FRISA",
        "precio": 1700
    },
    "411122026": {
        "nombre": "REMERA BENGOLEA H.LISA ESC.V-",
        "precio": 1200
    },
    "811122102": {
        "nombre": "REMERA SANTA ROSA C-CANESU MUJER",
        "precio": 318
    },
    "411140002": {
        "nombre": "REMERA BENGOLEA H.LISA M/C",
        "precio": 1800
    },
    "411138000": {
        "nombre": "REMERA POLO PAMPERO M/C H.",
        "precio": 2500
    },
    "411505002": {
        "nombre": "REM. POLO SARMIENTO RAY H. M/C",
        "precio": 570
    },
    "411514103": {
        "nombre": "REMERA POLO LARREA RAY. H.M/C MELANGE",
        "precio": 550
    },
    "811138000": {
        "nombre": "REMERA POLO PAMPERO MUJER .M/C",
        "precio": 920
    },
    "811514101": {
        "nombre": "REMERA DEL SUR M. M/C MELANGE",
        "precio": 318
    },
    "911122103": {
        "nombre": "REMERA MARINERA N. M/C",
        "precio": 245
    },
    "911501002": {
        "nombre": "CANGURO MANCHAS N. CAMUFLADO",
        "precio": 760
    },
    "911501003": {
        "nombre": "BUZO MANCHA  N. CAMUFLADO",
        "precio": 1800
    },
    "912501010": {
        "nombre": "BUZO MANCHA  N. CAMUFLADO",
        "precio": 560
    },
    "911118000": {
        "nombre": "BUZO HORNILLOS NIÑOS",
        "precio": 480
    },
    "811139119": {
        "nombre": "BUZO LITORAL OVZ",
        "precio": 76400
    },
    "411104003": {
        "nombre": "CAMISA DE JEAN ARRAYAN",
        "precio": 99000
    },
    "411104004": {
        "nombre": "CAMISA DE JEAN ARRAYAN BC",
        "precio": 95000
    },
    "811139120": {
        "nombre": "BUZO ALBA",
        "precio": 70200
    },
    "811147020": {
        "nombre": "MUSCULOSA LLANURA",
        "precio": 33400
    },
    "812139010": {
        "nombre": "SHORT PALMAR",
        "precio": 60900
    },
    "812139011": {
        "nombre": "JOGGING MORA",
        "precio": 74800
    },
    "812106078": {
        "nombre": "CALZA ARCE",
        "precio": 40900
    },
    "812106079": {
        "nombre": "CALZA AUSTRAL",
        "precio": 52900
    },
    "811106256": {
        "nombre": "MUSCULOSA MAREA",
        "precio": 33500
    },
    "811122226": {
        "nombre": "REMERA ORQUIDEA",
        "precio": 38800
    },
    "811122227": {
        "nombre": "REMERA GARDENIA",
        "precio": 34300
    },
    "811122228": {
        "nombre": "REMERA PASIONARIA",
        "precio": 39200
    },
    "811122229": {
        "nombre": "REMERON HORTENSIA",
        "precio": 43300
    },
    "411122184": {
        "nombre": "REMERA BELTRAN",
        "precio": 46600
    },
    "411122185": {
        "nombre": "REMERA MARMOL",
        "precio": 40300
    },
    "411139005": {
        "nombre": "BUZO GRANADEROS",
        "precio": 67900
    },
    "411139006": {
        "nombre": "BUZO ARCOS OVZ",
        "precio": 74000
    },
    "421134188": {
        "nombre": "MOCASIN IRUYA",
        "precio": 165000
    },
    "421134189": {
        "nombre": "ZAPATILLA TAPALQUE",
        "precio": 198500
    },
    "821134207": {
        "nombre": "SANDALIA OSTENDE",
        "precio": 100500
    },
    "821134208": {
        "nombre": "SANDALIA VALERIA",
        "precio": 81000
    },
    "821134209": {
        "nombre": "ZUECO VIEDMA",
        "precio": 128000
    },
    "821134210": {
        "nombre": "SANDALIA GESELL",
        "precio": 95000
    },
    "821134211": {
        "nombre": "NAUTICO PEHUENCO",
        "precio": 148500
    },
    "821134212": {
        "nombre": "MOCASIN GAIMAN",
        "precio": 143000
    },
    "U21134004": {
        "nombre": "SANDALIA CARILO",
        "precio": 117500
    },
    "824134200": {
        "nombre": "MOCASIN RUTA CUERO",
        "precio": 138000
    },
    "421134183": {
        "nombre": "ZAPATILLA NARANJO",
        "precio": 162000
    },
    "821134198": {
        "nombre": "ZAPATILLA ABRAPAMPA",
        "precio": 122000
    },
    "821134199": {
        "nombre": "MOCASIN TRIGAL CUERO",
        "precio": 142500
    },
    "421134184": {
        "nombre": "MOCASIN SAUCE H.",
        "precio": 97500
    },
    "821134201": {
        "nombre": "MOCASIN SAUCE M.",
        "precio": 88500
    },
    "U21134000": {
        "nombre": "NAUTICO TANDIL",
        "precio": 107700
    },
    "U21134001": {
        "nombre": "PANCHA CORRENTOSO",
        "precio": 123900
    },
    "821134194": {
        "nombre": "ZAPATILLA ARENAL",
        "precio": 137000
    },
    "821134195": {
        "nombre": "SANDALIA SALVIA",
        "precio": 79500
    },
    "821134196": {
        "nombre": "SANDALIA CEIBO",
        "precio": 69000
    },
    "821154002": {
        "nombre": "NAUTICO TRIGAL",
        "precio": 122500
    },
    "U21134002": {
        "nombre": "SANDALIA IBICUY",
        "precio": 105500
    },
    "421154002": {
        "nombre": "MOCASIN CACHI",
        "precio": 167000
    },
    "421154001": {
        "nombre": "BOTA CHIMBAS GAMUZA",
        "precio": 143800
    },
    "421134135": {
        "nombre": "ZAPATILLA BERCEO CUERO",
        "precio": 173500
    },
    "821134168": {
        "nombre": "MOCASIN HEREDIA",
        "precio": 93900
    },
    "821134169": {
        "nombre": "ZAPATILLA ELISA",
        "precio": 129900
    },
    "821134170": {
        "nombre": "ZUECO DEL ESTE",
        "precio": 91400
    },
    "821134171": {
        "nombre": "SANDALIA NECOCHEA",
        "precio": 70400
    },
    "821134172": {
        "nombre": "MOCASIN ALAMEDA",
        "precio": 108100
    },
    "821134180": {
        "nombre": "SANDALIA MEDANOS",
        "precio": 63800
    },
    "821134181": {
        "nombre": "SANDALIA COPETONAS",
        "precio": 97500
    },
    "821134184": {
        "nombre": "NAUTICO PERDICES",
        "precio": 109100
    },
    "821134185": {
        "nombre": "BALERINA ATARDECER",
        "precio": 94100
    },
    "821134186": {
        "nombre": "BOTA ERNESTINA",
        "precio": 143300
    },
    "824134113": {
        "nombre": "BOTA MARIA",
        "precio": 180600
    },
    "824134114": {
        "nombre": "BOTA CASTORES",
        "precio": 143900
    },
    "821154000": {
        "nombre": "MOCASIN RUTA",
        "precio": 122400
    },
    "U13106003": {
        "nombre": "ROMPEVIENTO DELTA",
        "precio": 120000
    },
    "U13106002": {
        "nombre": "ROMPEVIENTO EL TALAR",
        "precio": 115000
    },
    "U13106004": {
        "nombre": "IMPERMEABLE BLEST",
        "precio": 120000
    },
    "821154001": {
        "nombre": "BOTA JUNIN",
        "precio": 130200
    },
    "813106065": {
        "nombre": "CAMPERA VALLE",
        "precio": 155000
    },
    "813106066": {
        "nombre": "CHALECO VERA",
        "precio": 145000
    },
    "813106080": {
        "nombre": "PARKA MAQUINCHAO",
        "precio": 173000
    },
    "413106028": {
        "nombre": "CAMPERA RIBERA",
        "precio": 155000
    },
    "413106029": {
        "nombre": "CHALECO ROJAS",
        "precio": 145000
    },
    "413106037": {
        "nombre": "PARKA CASTOR",
        "precio": 173000
    },
    "424653156": {
        "nombre": "PANCHA LONA HICKORY RAYADO",
        "precio": 530
    },
    "821134000": {
        "nombre": "ZAPATILLA SUR M. GAMUZON",
        "precio": 99990
    },
    "824134015": {
        "nombre": "MOCASION FLORIDA",
        "precio": 17900
    },
    "824134016": {
        "nombre": "SANDALIA ALTA ALVEAR",
        "precio": 22900
    },
    "824134021": {
        "nombre": "MARTINEZ MUJER",
        "precio": 11900
    },
    "824119001": {
        "nombre": "SANDALIA LA BOCA",
        "precio": 15900
    },
    "824119002": {
        "nombre": "SANDALIA QUEBRACHO",
        "precio": 15900
    },
    "824119006": {
        "nombre": "FRANCISCANA MARTINEZ",
        "precio": 21290
    },
    "824119904": {
        "nombre": "ALPARGATA ENTERA OLIVOS CUERO Y YUTE",
        "precio": 13500
    },
    "824119906": {
        "nombre": "FRANCISCANA MARTINEZ CUERO",
        "precio": 21290
    },
    "424134010": {
        "nombre": "ZAPATILLA CUERO CHURRUCA",
        "precio": 12900
    },
    "U13106001": {
        "nombre": "ROMPEVIENTO CRUZ",
        "precio": 63500
    },
    "912106059": {
        "nombre": "PANTALON DEPORTIVO",
        "precio": 39500
    },
    "912122028": {
        "nombre": "PANTALON CARGO RIO",
        "precio": 40500
    },
    "912139032": {
        "nombre": "PANTALON TERE",
        "precio": 43000
    },
    "911106074": {
        "nombre": "BUZO TEO",
        "precio": 32000
    },
    "911118028": {
        "nombre": "CAMPERA NOA",
        "precio": 42500
    },
    "912118011": {
        "nombre": "JOGGING NOA",
        "precio": 36000
    },
    "911122317": {
        "nombre": "SWEATER",
        "precio": 27500
    },
    "911122318": {
        "nombre": "REMERA MAPA ANIMALES",
        "precio": 30000
    },
    "911122319": {
        "nombre": "REMERA AVENTURA",
        "precio": 26500
    },
    "911122320": {
        "nombre": "REMERA FUTBOL",
        "precio": 3000
    },
    "911122321": {
        "nombre": "REMERA BUENOS AIRES",
        "precio": 26000
    },
    "911122322": {
        "nombre": "REMERA RAYADA",
        "precio": 27500
    },
    "911122323": {
        "nombre": "REMERA MAPA FLORES",
        "precio": 33000
    },
    "911122324": {
        "nombre": "REMERA TERERE",
        "precio": 27500
    },
    "911122325": {
        "nombre": "REMERA MARIPOSAS",
        "precio": 26000
    },
    "911122326": {
        "nombre": "REMERA ELENA",
        "precio": 21000
    },
    "911122327": {
        "nombre": "MUSCULOSA FLAME",
        "precio": 19500
    },
    "911122328": {
        "nombre": "MUSCULOSA DESAGUJADA",
        "precio": 19500
    },
    "911122329": {
        "nombre": "BLUSA FRIDA",
        "precio": 26000
    },
    "911122330": {
        "nombre": "VESTIDO ESTRELLA",
        "precio": 36000
    },
    "911122331": {
        "nombre": "VESTIDO FRIDA",
        "precio": 38000
    },
    "911193000": {
        "nombre": "BUZO OVER",
        "precio": 45500
    },
    "912104001": {
        "nombre": "SHORT FALDA JAZMIN",
        "precio": 38000
    },
    "912122029": {
        "nombre": "PANTALON FRIDA",
        "precio": 32000
    },
    "912122030": {
        "nombre": "PANTALON JOGGIN UNISEX",
        "precio": 39000
    },
    "912122031": {
        "nombre": "SHORT FRIDA",
        "precio": 29500
    },
    "912122032": {
        "nombre": "BERMUDA GABARDINA COLEGIAL",
        "precio": 38000
    },
    "911139033": {
        "nombre": "BUZO DEPORTIVO LIVIANO",
        "precio": 38000
    },
    "911139034": {
        "nombre": "BUZO RUSTICO CON CAPUCHA",
        "precio": 37500
    },
    "912139034": {
        "nombre": "PANTALON DEPORTIVO LIVIANO",
        "precio": 37500
    },
    "912139035": {
        "nombre": "SHORT DEPORTIVO",
        "precio": 22000
    },
    "911193001": {
        "nombre": "CANGURO UNISEX",
        "precio": 49500
    },
    "811122118": {
        "nombre": "VESTIDO ROS<RIO",
        "precio": 11900
    },
    "811122119": {
        "nombre": "MONO CAROLINA",
        "precio": 30000
    },
    "913106025": {
        "nombre": "CAMPERA CON CAPUCHA DESMONTABLE",
        "precio": 73000
    },
    "913106026": {
        "nombre": "CHALECO ANDES CON CAPUCHA DESMONTABLE",
        "precio": 63500
    },
    "911106067": {
        "nombre": "CAMPERA GUIDO",
        "precio": 37000
    },
    "911106068": {
        "nombre": "CAMPERA CIRO",
        "precio": 41500
    },
    "911106069": {
        "nombre": "BUZO DEPORTIVO",
        "precio": 40500
    },
    "911106070": {
        "nombre": "CAPITA DE LLUVIA",
        "precio": 46500
    },
    "911106071": {
        "nombre": "REMERA DEPORTIVA",
        "precio": 19500
    },
    "911106072": {
        "nombre": "JUMPER GINA",
        "precio": 42500
    },
    "911106073": {
        "nombre": "BUZO FRISA CON CAPUCHA",
        "precio": 39000
    },
    "911122311": {
        "nombre": "REMERA ALINA",
        "precio": 31200
    },
    "911122312": {
        "nombre": "REMERA POSTAL",
        "precio": 24000
    },
    "911122313": {
        "nombre": "REMERA MC RAYADA",
        "precio": 22000
    },
    "911122314": {
        "nombre": "BUZO TOMAS",
        "precio": 43500
    },
    "911122315": {
        "nombre": "BUZO JOACO",
        "precio": 38000
    },
    "911122316": {
        "nombre": "REMERA REFUGIO",
        "precio": 23500
    },
    "811122120": {
        "nombre": "TOP VALERIA",
        "precio": 6990
    },
    "911122104": {
        "nombre": "REMERA EQUIPO CHICAS",
        "precio": 6700
    },
    "911122105": {
        "nombre": "REMERA PALMERAS",
        "precio": 6700
    },
    "911122106": {
        "nombre": "REMERA ARCO IRIS",
        "precio": 4180
    },
    "911122107": {
        "nombre": "REMERA FLORES BORDADA",
        "precio": 3920
    },
    "911122108": {
        "nombre": "REMERA AMOR APLICADA",
        "precio": 15000
    },
    "911122109": {
        "nombre": "REMERA FLORES LINEAS",
        "precio": 14500
    },
    "911122110": {
        "nombre": "VESTIDO JERSEY BATIK",
        "precio": 5670
    },
    "911122111": {
        "nombre": "REMERA BASICA LISA",
        "precio": 22500
    },
    "911122112": {
        "nombre": "REMERA ESTAMPADO",
        "precio": 6700
    },
    "911122113": {
        "nombre": "REMERA AURICULARES",
        "precio": 5900
    },
    "911122114": {
        "nombre": "REMERA SKATE",
        "precio": 13500
    },
    "911122115": {
        "nombre": "REMERA PLAYA",
        "precio": 3690
    },
    "911122116": {
        "nombre": "REMERA PLAYA TEÑIDA",
        "precio": 5900
    },
    "911122117": {
        "nombre": "REMERA CANCHA FUTBOL",
        "precio": 14500
    },
    "911122118": {
        "nombre": "REMERA BICI",
        "precio": 5900
    },
    "911122119": {
        "nombre": "REMERA JOYSTICK",
        "precio": 3920
    },
    "911122120": {
        "nombre": "REMERA RECALCULANDO",
        "precio": 19500
    },
    "911122121": {
        "nombre": "REMERA ESTAMPADO",
        "precio": 13500
    },
    "911122122": {
        "nombre": "REMERA BASICA LISA",
        "precio": 13600
    },
    "911122123": {
        "nombre": "VESTIDO ISA SIN MANGAS",
        "precio": 42800
    },
    "911122124": {
        "nombre": "REMERA AMOR",
        "precio": 5520
    },
    "911122125": {
        "nombre": "REMERA GUITARRA",
        "precio": 5520
    },
    "911122126": {
        "nombre": "REMERA FLORES",
        "precio": 5520
    },
    "911122127": {
        "nombre": "REMERA TIGRE",
        "precio": 5720
    },
    "911122128": {
        "nombre": "REMERA CORAZON",
        "precio": 5940
    },
    "911122129": {
        "nombre": "REMERA PATIN",
        "precio": 5940
    },
    "911122130": {
        "nombre": "BUZO ESTAMPADO",
        "precio": 8860
    },
    "911122131": {
        "nombre": "BUZO PAMPERO",
        "precio": 29500
    },
    "911122132": {
        "nombre": "REMERA SKATE ELECTRICO",
        "precio": 5870
    },
    "911122133": {
        "nombre": "REMERA MONTAÑA",
        "precio": 5870
    },
    "911122134": {
        "nombre": "REMERA MANOS",
        "precio": 5870
    },
    "911122135": {
        "nombre": "REMERA JOYSTICK",
        "precio": 6210
    },
    "911122136": {
        "nombre": "REMERA FUTBOL",
        "precio": 6330
    },
    "911122137": {
        "nombre": "REMERA SKATE CIUDAD",
        "precio": 5870
    },
    "911122138": {
        "nombre": "BUZO BASICO",
        "precio": 9960
    },
    "911122139": {
        "nombre": "MUSCULOSA ANTEOJOS",
        "precio": 12500
    },
    "911122144": {
        "nombre": "REMERA FLAMENCO",
        "precio": 6900
    },
    "911122145": {
        "nombre": "REMERA ATARDECER",
        "precio": 13500
    },
    "911122146": {
        "nombre": "REMERA CEREZAS",
        "precio": 14300
    },
    "911122147": {
        "nombre": "REMERA FRUTAS",
        "precio": 13500
    },
    "911122148": {
        "nombre": "MUSCULOSA RAYADA",
        "precio": 13400
    },
    "911122140": {
        "nombre": "REMERA BASICA LISA M/L NENE",
        "precio": 10900
    },
    "911122141": {
        "nombre": "REMERA BASICA LISA M/L NENA",
        "precio": 16500
    },
    "911122142": {
        "nombre": "REMERA RAYO",
        "precio": 13500
    },
    "911122143": {
        "nombre": "REMERA CORAZON FLAMENCO",
        "precio": 13500
    },
    "911122149": {
        "nombre": "BUZO BASICO WAFLE",
        "precio": 9200
    },
    "911122150": {
        "nombre": "VESTIDO SOLERO",
        "precio": 23900
    },
    "911122151": {
        "nombre": "VESTIDO ISA CON MANGAS",
        "precio": 42800
    },
    "911122152": {
        "nombre": "REMERA ROCK",
        "precio": 14500
    },
    "911122157": {
        "nombre": "REMERA PARAISO",
        "precio": 19300
    },
    "911122158": {
        "nombre": "REMERA BOLSILLO",
        "precio": 13500
    },
    "911122159": {
        "nombre": "REMERA FANTASIA",
        "precio": 14500
    },
    "911122160": {
        "nombre": "MUSCULOSA CASCO",
        "precio": 8300
    },
    "911122161": {
        "nombre": "REMERA UNICORNIO LENTEJUELAS",
        "precio": 13500
    },
    "911106032": {
        "nombre": "SWEATER POLERA LARGO",
        "precio": 6440
    },
    "911106033": {
        "nombre": "CHALECO MICROPOLAR CUADROS",
        "precio": 9200
    },
    "911106034": {
        "nombre": "CAMPERA LEÑADORA",
        "precio": 11460
    },
    "911106035": {
        "nombre": "CHALECO MICROPOLAR A CUADROS",
        "precio": 9200
    },
    "911106036": {
        "nombre": "BUZO PELUDO",
        "precio": 8510
    },
    "911106037": {
        "nombre": "POLERA BASICA",
        "precio": 20500
    },
    "911122153": {
        "nombre": "REMERA JEEP",
        "precio": 8990
    },
    "911122154": {
        "nombre": "REMERA SKATER",
        "precio": 19500
    },
    "911122155": {
        "nombre": "REMERA PALMERA",
        "precio": 7150
    },
    "911122156": {
        "nombre": "REMERA PELOTAS",
        "precio": 20000
    },
    "911106020": {
        "nombre": "BUZO ANI PELUDO",
        "precio": 29500
    },
    "911106047": {
        "nombre": "VESTIDO FLOR DIGITAL",
        "precio": 29400
    },
    "911106050": {
        "nombre": "CAMISACO LEÑADOR",
        "precio": 55000
    },
    "911106052": {
        "nombre": "CAMPERA DANI",
        "precio": 35000
    },
    "911106053": {
        "nombre": "BUZO DARLON",
        "precio": 27900
    },
    "911106054": {
        "nombre": "BUZO ROMA",
        "precio": 26000
    },
    "911106055": {
        "nombre": "BUZO AMBAR",
        "precio": 26700
    },
    "911106056": {
        "nombre": "CHALECO FELIPE",
        "precio": 41500
    },
    "911106057": {
        "nombre": "CHALECO IRENE",
        "precio": 71300
    },
    "911106058": {
        "nombre": "JUMPER EMMA VIYELA",
        "precio": 51500
    },
    "911106062": {
        "nombre": "MUSCULOSA MALVÓN",
        "precio": 22600
    },
    "911106063": {
        "nombre": "VESTIVO ESPIGA",
        "precio": 42800
    },
    "911106064": {
        "nombre": "MONO MARINA",
        "precio": 38000
    },
    "911106065": {
        "nombre": "VESTIDO FLOR RAYADO",
        "precio": 47000
    },
    "911106066": {
        "nombre": "MUSCULOSA MORLEY LAVADO",
        "precio": 20100
    },
    "911107001": {
        "nombre": "CHALECO MATELASEADO",
        "precio": 6480
    },
    "911106004": {
        "nombre": "REMERA DEPORTIVA",
        "precio": 1800
    },
    "911106005": {
        "nombre": "REMERA DEPORTIVA",
        "precio": 2200
    },
    "911106006": {
        "nombre": "SWEATER MALENA con volado",
        "precio": 30000
    },
    "911106007": {
        "nombre": "CHALECO PELUDO",
        "precio": 1850
    },
    "911106009": {
        "nombre": "SACO LANILLA VOLADOS",
        "precio": 30000
    },
    "911106010": {
        "nombre": "BUZO DEPORTIVO",
        "precio": 9270
    },
    "911106011": {
        "nombre": "SOLERO LORE FIBRANA",
        "precio": 5900
    },
    "912520012": {
        "nombre": "VESTIDO CORA N JERSEY SUPLE",
        "precio": 1600
    },
    "912520013": {
        "nombre": "VESTIDO ALI N JERSEY FLAME ESTAMPADA",
        "precio": 1600
    },
    "912525000": {
        "nombre": "SHORT POLLERA ESCOLAR",
        "precio": 20500
    },
    "912525001": {
        "nombre": "CALZA ESCOLAR",
        "precio": 14500
    },
    "912529000": {
        "nombre": "PANT. EMILIO DENIM",
        "precio": 550
    },
    "912529001": {
        "nombre": "PANT.EMILIA DENIM",
        "precio": 29200
    },
    "912529002": {
        "nombre": "PANT. HONORIO NIÑO",
        "precio": 6720
    },
    "912529003": {
        "nombre": "PANTALÓN ALBA NIÑA",
        "precio": 6720
    },
    "912529004": {
        "nombre": "SHORT DENIM",
        "precio": 755
    },
    "912529005": {
        "nombre": "POLLERA DENIM CON VOLADOS",
        "precio": 790
    },
    "912530000": {
        "nombre": "BERMUDA JULIAN CARGO PAPER",
        "precio": 600
    },
    "912530001": {
        "nombre": "PANTALÓN LORENZO N. PAPER",
        "precio": 8900
    },
    "912533000": {
        "nombre": "CALZA PUNTO ROMA",
        "precio": 540
    },
    "912544000": {
        "nombre": "CALZA PUNTITOS",
        "precio": 600
    },
    "912550000": {
        "nombre": "LEGGINS SOL N DENIM C/LYCRA",
        "precio": 499
    },
    "912611101": {
        "nombre": "POLLERA JAZMIN",
        "precio": 1250
    },
    "912711101": {
        "nombre": "SHORT LUCIA GABARDINA",
        "precio": 400
    },
    "912711139": {
        "nombre": "SHORT OLIVIA",
        "precio": 900
    },
    "913106007": {
        "nombre": "CHALECO AGUS MICROPOLAR ESTAMP.",
        "precio": 710
    },
    "913106009": {
        "nombre": "ROMPEVIENTO AMBER",
        "precio": 3480
    },
    "913106010": {
        "nombre": "ROMPEVIENTO APOLO",
        "precio": 30000
    },
    "913106012": {
        "nombre": "ROMPEVIENTOS CLARI",
        "precio": 3340
    },
    "913106014": {
        "nombre": "ROMPEVIENTOS SUR",
        "precio": 3480
    },
    "913106021": {
        "nombre": "CAMPERA MATELASEADA BONDEADA",
        "precio": 89700
    },
    "913106023": {
        "nombre": "ROMPEVIENTO",
        "precio": 34900
    },
    "913106024": {
        "nombre": "CAMPERA INDIGO MATELASEADA",
        "precio": 89700
    },
    "913107000": {
        "nombre": "CHALECO MANU FANTASIA",
        "precio": 6460
    },
    "913107001": {
        "nombre": "CAMPERA JOSE MAT.  C/CAPUCHA",
        "precio": 7200
    },
    "913107003": {
        "nombre": "CHALECO MATELASEADO COMBINADO",
        "precio": 2220
    },
    "913111152": {
        "nombre": "CHALECO NIÑO JULI USX",
        "precio": 6480
    },
    "91311152": {
        "nombre": "CHALECO NIÑO JULI USX",
        "precio": 6480
    },
    "913122010": {
        "nombre": "BUZO ALAN N RUSTICO ESTAMPADO",
        "precio": 570
    },
    "912106028": {
        "nombre": "BIKER",
        "precio": 14000
    },
    "912122006": {
        "nombre": "SHORT CATA DENIN Y GABARDINA",
        "precio": 3900
    },
    "912122007": {
        "nombre": "SHORT LOLI JERSEY",
        "precio": 770
    },
    "912122008": {
        "nombre": "CALZA LYCRA ESTAMPADA",
        "precio": 18200
    },
    "912501000": {
        "nombre": "REMERA POLO N. M/C PIQUE RAY.",
        "precio": 440
    },
    "912122011": {
        "nombre": "SHORT FLAVIA N RUSTICO ESTAMPADO FLORES",
        "precio": 2100
    },
    "912122012": {
        "nombre": "SHORT JERSEY",
        "precio": 4650
    },
    "912182102": {
        "nombre": "PANTALÓN FELIPE NIÑO CORDEROY",
        "precio": 8720
    },
    "912213014": {
        "nombre": "PANTALÓN LUCA GABARDINA",
        "precio": 43500
    },
    "912213029": {
        "nombre": "PANTALÓN LUCA JOGGER BC",
        "precio": 43500
    },
    "912500004": {
        "nombre": "BERMUDA HILARIO DENIM BC",
        "precio": 48500
    },
    "912545000": {
        "nombre": "BERMUDA BENGALINA CON CORDON",
        "precio": 6360
    },
    "912549000": {
        "nombre": "SHORT PILI N RUSTICO LAVADO",
        "precio": 900
    },
    "912500006": {
        "nombre": "SHORT RITA DENIM BC",
        "precio": 26500
    },
    "912500005": {
        "nombre": "SHORT RITA DENIM",
        "precio": 26500
    },
    "912506018": {
        "nombre": "JEAN MALVINA GABARDINA",
        "precio": 36800
    },
    "912508000": {
        "nombre": "CALZA MARGARITA ESTAMPADA",
        "precio": 21400
    },
    "912508001": {
        "nombre": "CALZA MARGARITA MODAL C/TEXTURA",
        "precio": 400
    },
    "912508004": {
        "nombre": "CALZA CLOE",
        "precio": 16000
    },
    "912508005": {
        "nombre": "CALZA PLUSH",
        "precio": 18200
    },
    "912506000": {
        "nombre": "PANT. IVANA GAB. FANTASIA",
        "precio": 2100
    },
    "912506001": {
        "nombre": "PANTALÓN IVANA CAMOUFLADO",
        "precio": 450
    },
    "912506002": {
        "nombre": "CALZA AMARANTA",
        "precio": 3080
    },
    "912506003": {
        "nombre": "POLLERA ANGELICA",
        "precio": 4500
    },
    "912506004": {
        "nombre": "PANTALÓN GABARDINA CON MORLEY",
        "precio": 2140
    },
    "912506005": {
        "nombre": "PANTALÓN DENIM CON MORLEY",
        "precio": 10900
    },
    "912506008": {
        "nombre": "SHORT GABARDINA",
        "precio": 1200
    },
    "912506009": {
        "nombre": "BERMUDA HILARIO GABARDINA",
        "precio": 47000
    },
    "912506011": {
        "nombre": "BERMUDA HILARIO  ESTAMPADA",
        "precio": 34500
    },
    "912506012": {
        "nombre": "PANTALÓN JOGGER CARGO",
        "precio": 52000
    },
    "912506013": {
        "nombre": "PANTALÓN CARGO RECTO CAMUFLADO",
        "precio": 48300
    },
    "912506014": {
        "nombre": "PANTALÓN CARGO RECTO",
        "precio": 57500
    },
    "912122017": {
        "nombre": "BERMUDA DANIEL PANAL",
        "precio": 24200
    },
    "912122018": {
        "nombre": "PANTALÓN CIRO",
        "precio": 28800
    },
    "912122019": {
        "nombre": "PANTALÓN LUZ",
        "precio": 32200
    },
    "912122020": {
        "nombre": "PANTALÓN CARGO BENICIO",
        "precio": 37500
    },
    "912122021": {
        "nombre": "PANTALÓN CLOE FRISA",
        "precio": 34000
    },
    "912122022": {
        "nombre": "PANTALÓN CLOE RUSTICO",
        "precio": 33000
    },
    "912122023": {
        "nombre": "SHORT-FALDA JAZMIN",
        "precio": 39100
    },
    "912122024": {
        "nombre": "BERMUDA CARGO RIO",
        "precio": 37800
    },
    "912122025": {
        "nombre": "BERMUDA CIRO",
        "precio": 33500
    },
    "912122026": {
        "nombre": "PANTALÓN CARGO RIO",
        "precio": 42300
    },
    "912124000": {
        "nombre": "SHORT LOLITA",
        "precio": 460
    },
    "912124001": {
        "nombre": "PANTALÓN MAGNOLIA FANTASIA",
        "precio": 36800
    },
    "912128000": {
        "nombre": "SHORT DE BAÑO BRUNO",
        "precio": 1900
    },
    "912140010": {
        "nombre": "POLLERA JULI N JERSEY FANTASIA",
        "precio": 1500
    },
    "912140050": {
        "nombre": "POLLERA AMAPOLLA",
        "precio": 5000
    },
    "912147000": {
        "nombre": "SHORT RITA MORLEY",
        "precio": 21900
    },
    "912181102": {
        "nombre": "PANTALÓN ROCIO NIÑA CORDEROY",
        "precio": 590
    },
    "912181506": {
        "nombre": "PANTALÓN IVANA NIÑA",
        "precio": 7920
    },
    "912361101": {
        "nombre": "BERMUDA GONZALO",
        "precio": 460
    },
    "912411106": {
        "nombre": "CALZA MORENA (LANILLA)",
        "precio": 240
    },
    "912411508": {
        "nombre": "CALZA MARGARITA LISA",
        "precio": 18000
    },
    "912500000": {
        "nombre": "SHORT DENIM",
        "precio": 39100
    },
    "912500001": {
        "nombre": "BERMUDA GABARDINA CON MORLEY",
        "precio": 6360
    },
    "912500002": {
        "nombre": "BERMUDA HILARIO DENIM",
        "precio": 47000
    },
    "912106007": {
        "nombre": "SHORT PLANO",
        "precio": 400
    },
    "912106008": {
        "nombre": "SHORT DEPORTIVO",
        "precio": 950
    },
    "912106009": {
        "nombre": "POLLERA CANCAN TUL",
        "precio": 900
    },
    "912106010": {
        "nombre": "PANTALÓN GABARDINA CON CINTURA",
        "precio": 8930
    },
    "912106011": {
        "nombre": "PANTALÓN LANILLA",
        "precio": 6210
    },
    "912106012": {
        "nombre": "JOGGING DEPORTIVO",
        "precio": 8630
    },
    "912106015": {
        "nombre": "PANTALÓN CARGO NENA",
        "precio": 2570
    },
    "912106016": {
        "nombre": "CALZA CLOE ESTAMPADA",
        "precio": 12700
    },
    "912106021": {
        "nombre": "SHORT WAFLE",
        "precio": 11660
    },
    "911544000": {
        "nombre": "BUZO AMIGOS",
        "precio": 880
    },
    "912101004": {
        "nombre": "PANTALÓN CARGO RECTO",
        "precio": 66000
    },
    "912101005": {
        "nombre": "SHORT NARCISO",
        "precio": 630
    },
    "912101010": {
        "nombre": "BERMUDA GONZALO N. GAB ESTAMPADA",
        "precio": 800
    },
    "912101011": {
        "nombre": "SHORT LUCIA N GABARDINA FANTASIA",
        "precio": 450
    },
    "912106051": {
        "nombre": "PANTALÓN DARLON",
        "precio": 31100
    },
    "912106052": {
        "nombre": "PANTALÓN ROMA",
        "precio": 26300
    },
    "912106053": {
        "nombre": "PANTALÓN AMBAR",
        "precio": 26500
    },
    "912106054": {
        "nombre": "PANTALÓN FRIDA RAYADO",
        "precio": 28300
    },
    "912106055": {
        "nombre": "SHORT MICA",
        "precio": 20700
    },
    "912106056": {
        "nombre": "SHORT MALVA",
        "precio": 32000
    },
    "912106057": {
        "nombre": "BERMUDA FARO",
        "precio": 32000
    },
    "912106058": {
        "nombre": "PANTALÓN FARO",
        "precio": 27600
    },
    "912118001": {
        "nombre": "PANTALÓN FER FRISA",
        "precio": 35000
    },
    "912118002": {
        "nombre": "PANTALÓN FER FRISA ESTAMPADO",
        "precio": 2490
    },
    "912118003": {
        "nombre": "JOGGING BABUCHA",
        "precio": 1190
    },
    "911544001": {
        "nombre": "BUZO SKATER",
        "precio": 5990
    },
    "911545000": {
        "nombre": "VESTIDO MOÑO",
        "precio": 5900
    },
    "911545001": {
        "nombre": "VESTIDO FLOR",
        "precio": 6170
    },
    "911549000": {
        "nombre": "REMERA MAGDA M/C ESTAMPADA",
        "precio": 270
    },
    "911611141": {
        "nombre": "CAMPERA MICROPOLAR FERNANDO",
        "precio": 1250
    },
    "911611514": {
        "nombre": "CANGURO CAMILA",
        "precio": 1990
    },
    "911612514": {
        "nombre": "CANGURO CAMILO",
        "precio": 490
    },
    "912101003": {
        "nombre": "PANTALÓN LORENZO CAMOUFLADO",
        "precio": 13990
    },
    "912118004": {
        "nombre": "CALZA LOLA",
        "precio": 17000
    },
    "912118005": {
        "nombre": "BUZO CON VOLADOS AMIGOS",
        "precio": 870
    },
    "912118006": {
        "nombre": "JOGGING PILAR",
        "precio": 32500
    },
    "912118007": {
        "nombre": "CALZA TERMICA ESTAMPADA",
        "precio": 4900
    },
    "912118009": {
        "nombre": "PANTALÓN ARCOIRIS",
        "precio": 2490
    },
    "912122000": {
        "nombre": "PANTALÓN JOAQUIN A CUADROS",
        "precio": 9200
    },
    "912122001": {
        "nombre": "PANTALÓN JOAQUINA A CUADROS",
        "precio": 5990
    },
    "912122002": {
        "nombre": "SHORT DE MORLEY CON VOLADOS",
        "precio": 860
    },
    "912122003": {
        "nombre": "PANTALÓN LARGO DE MORLEY - FRIDA",
        "precio": 32200
    },
    "912139001": {
        "nombre": "BERMUDA TEO N. RUSTICO C/ESTAMPA",
        "precio": 4900
    },
    "912139005": {
        "nombre": "SHORT AURELIANO RUSTICO",
        "precio": 440
    },
    "912139006": {
        "nombre": "SHORT HIPOLITO CARGO",
        "precio": 1200
    },
    "912139008": {
        "nombre": "SHORT RUSTICO",
        "precio": 900
    },
    "912139009": {
        "nombre": "SHORT DEPORTIVO",
        "precio": 1800
    },
    "912139010": {
        "nombre": "BERMUDA RUSTICO RAYOS",
        "precio": 4500
    },
    "912139011": {
        "nombre": "PANTALÓN RUSTICO",
        "precio": 34000
    },
    "912118008": {
        "nombre": "JOGGING FELIX",
        "precio": 32500
    },
    "912139014": {
        "nombre": "SHORT DE RUSTICO  CATA",
        "precio": 22600
    },
    "912139015": {
        "nombre": "PANTALÓN JOGGING",
        "precio": 2330
    },
    "912139016": {
        "nombre": "BERMUDA DANIEL",
        "precio": 24200
    },
    "912139017": {
        "nombre": "PANTALÓN DANIEL",
        "precio": 25500
    },
    "912139018": {
        "nombre": "PANTALÓN JOGGER",
        "precio": 7320
    },
    "912139019": {
        "nombre": "PANTALÓN MAGNOLIA DENIM",
        "precio": 36800
    },
    "912139020": {
        "nombre": "SHORT CLEO DENIM",
        "precio": 29900
    },
    "912139022": {
        "nombre": "JEAN MALVINA PAPERBAG",
        "precio": 34500
    },
    "912139023": {
        "nombre": "PANTALÓN LUCA JOGGER",
        "precio": 48500
    },
    "912139024": {
        "nombre": "SHORT RUSTICO ESTAMPADO",
        "precio": 7800
    },
    "912139025": {
        "nombre": "PANTALÓN MAGNOLIA DENIM BC",
        "precio": 36800
    },
    "912139026": {
        "nombre": "SHORT CLEO BC",
        "precio": 29900
    },
    "912139027": {
        "nombre": "PANTALÓN JOGGER LISO",
        "precio": 6000
    },
    "912139028": {
        "nombre": "JEAN MALVINA BC",
        "precio": 36800
    },
    "912139029": {
        "nombre": "PANTALÓN LUCA JOGGER BC",
        "precio": 49500
    },
    "911118007": {
        "nombre": "BUZO ELSA CORAZON",
        "precio": 570
    },
    "911118008": {
        "nombre": "BUZO ELSA OTOÑAL",
        "precio": 570
    },
    "911118009": {
        "nombre": "JOGGING CANGURO",
        "precio": 8210
    },
    "811122323": {
        "nombre": "REMERA CEIBO RAYADA",
        "precio": 31500
    },
    "811166090": {
        "nombre": "BLUSA JUSTINA",
        "precio": 45500
    },
    "811505005": {
        "nombre": "REMERA JARILLA",
        "precio": 42500
    },
    "811508011": {
        "nombre": "BLUSA ROSARIO",
        "precio": 31500
    },
    "811511020": {
        "nombre": "REMERA FELISA",
        "precio": 31500
    },
    "812122232": {
        "nombre": "PANTALON JACINTA",
        "precio": 97500
    },
    "811142010": {
        "nombre": "CAMISA BONITA",
        "precio": 93000
    },
    "811106302": {
        "nombre": "BLUSA FRESIA",
        "precio": 76000
    },
    "811521012": {
        "nombre": "CAMISA MALENA TWILL",
        "precio": 92000
    },
    "811522249": {
        "nombre": "CAMISA MALENA RAYAS",
        "precio": 94500
    },
    "811525017": {
        "nombre": "CAMISA ORQUIDEA LISO",
        "precio": 93500
    },
    "811106303": {
        "nombre": "CAMISA SANTA ROSA",
        "precio": 75000
    },
    "811106304": {
        "nombre": "MUSCULOSA GENARA",
        "precio": 70500
    },
    "811106305": {
        "nombre": "BLUSA MARIANELA",
        "precio": 81500
    },
    "811106306": {
        "nombre": "VESTIDO MARIANELA LISO",
        "precio": 128000
    },
    "811106307": {
        "nombre": "VESTIDO MORA",
        "precio": 135000
    },
    "811543033": {
        "nombre": "CAMISA NOEL",
        "precio": 133500
    },
    "811543034": {
        "nombre": "MUSCULOSA NOEL",
        "precio": 82500
    },
    "811543035": {
        "nombre": "VESTIDO NOEL",
        "precio": 162500
    },
    "811545000": {
        "nombre": "MUSCULOSA SOLANA",
        "precio": 75500
    },
    "811545002": {
        "nombre": "BLUSA PILAR ESTAMPADA",
        "precio": 72500
    },
    "811545003": {
        "nombre": "CAMISA ALBA",
        "precio": 78500
    },
    "811545004": {
        "nombre": "VESTIDO MARIANELA ESTAMPADO",
        "precio": 103500
    },
    "811545005": {
        "nombre": "TUNICA GLORIA",
        "precio": 97500
    },
    "811545006": {
        "nombre": "VESTIDO MORA ESTAMPADO",
        "precio": 110000
    },
    "811545007": {
        "nombre": "VESTIDO NOA",
        "precio": 105000
    },
    "811545008": {
        "nombre": "VESTIDO ESMERALDA",
        "precio": 105000
    },
    "812104003": {
        "nombre": "PANTALON JARAMILLO DENIM",
        "precio": 124500
    },
    "812545004": {
        "nombre": "PANTALON PETRONA",
        "precio": 103500
    },
    "811545001": {
        "nombre": "BLUSA PILAR LISA",
        "precio": 72000
    },
    "812545005": {
        "nombre": "PANTALON SOLANA",
        "precio": 100000
    },
    "812545006": {
        "nombre": "SHORT SOLANA",
        "precio": 75000
    },
    "412513000": {
        "nombre": "BERMUDA SALTA",
        "precio": 105000
    },
    "412513001": {
        "nombre": "PANTALON SALTA",
        "precio": 132000
    },
    "413101032": {
        "nombre": "CHALECO REVERSIBLE USHUAIA",
        "precio": 164500
    },
    "413101034": {
        "nombre": "CAMPERA RAMALLO",
        "precio": 172500
    },
    "413122016": {
        "nombre": "CHALECO SANTIAGO",
        "precio": 116000
    },
    "413506000": {
        "nombre": "CHALECO SAFARI IBERA",
        "precio": 145500
    },
    "U13506000": {
        "nombre": "CAMPERA REMANSO BULL",
        "precio": 135000
    },
    "813106024": {
        "nombre": "SACO LEALES C/ CAPUCHA PIEL (MARISA)",
        "precio": 22490
    },
    "843122000": {
        "nombre": "PANTUFLA MUJER NEW TELA",
        "precio": 2330
    },
    "842173004": {
        "nombre": "PAÑUELOS 0,7 * 0,7",
        "precio": 2100
    },
    "842173006": {
        "nombre": "PAÑUELOS 0,50",
        "precio": 1220
    },
    "812536000": {
        "nombre": "PANTALÓN BRENDA",
        "precio": 94800
    },
    "813106016": {
        "nombre": "BOMBER MUJER NYLON",
        "precio": 47840
    },
    "813122001": {
        "nombre": "CAMPERA BASICA LAPACHITO",
        "precio": 15500
    },
    "813122002": {
        "nombre": "PARKAA LAS PALMAS (GROO)",
        "precio": 115700
    },
    "413506001": {
        "nombre": "CHAQUETA SAFARI MERLO",
        "precio": 158500
    },
    "413545000": {
        "nombre": "ROMPEVIENTO ALAMO",
        "precio": 159500
    },
    "413101033": {
        "nombre": "CAMPERA USHUAIA",
        "precio": 166000
    },
    "813122003": {
        "nombre": "CAMPERA CAZADORA AZUCENA GROO",
        "precio": 15500
    },
    "813122006": {
        "nombre": "PARKA CAMELIA",
        "precio": 199000
    },
    "813122007": {
        "nombre": "CAMPERA POSADAS BULL",
        "precio": 165000
    },
    "813128004": {
        "nombre": "CAMPERA INFLABLE ALHELI MICROFIBRA",
        "precio": 7670
    },
    "813134000": {
        "nombre": "CAMPERA RAMALLO M.C.CRASH",
        "precio": 350000
    },
    "813134001": {
        "nombre": "CHAQUETA OLGA",
        "precio": 450000
    },
    "813134002": {
        "nombre": "CAMISACO AMARANTO",
        "precio": 299500
    },
    "813134050": {
        "nombre": "CHAQUETA ROSENDA",
        "precio": 317300
    },
    "813134053": {
        "nombre": "CAMPERA RUFINO",
        "precio": 485000
    },
    "813134054": {
        "nombre": "CAMISACO LA CUMBRE",
        "precio": 370000
    },
    "813134055": {
        "nombre": "CAMPERA URSULA",
        "precio": 440000
    },
    "813142001": {
        "nombre": "BOMBER LIRIO (NYLON)",
        "precio": 2340
    },
    "813142002": {
        "nombre": "ROMPEVIENTO RESISTENCIA  (NYLON)",
        "precio": 43250
    },
    "813142004": {
        "nombre": "CAMPERA INFLABLE ALPINA NYLON",
        "precio": 30360
    },
    "813142005": {
        "nombre": "ROMPEVIENTO FLORENCIA",
        "precio": 135400
    },
    "813143000": {
        "nombre": "MONTGOMERY CON CAPUCHA PAÑO",
        "precio": 12586
    },
    "813143002": {
        "nombre": "BOMBER TAFI PAÑO",
        "precio": 10800
    },
    "813143006": {
        "nombre": "TRENCH MONTERO",
        "precio": 43080
    },
    "813143007": {
        "nombre": "TAPADO LULES",
        "precio": 40800
    },
    "813143008": {
        "nombre": "TAPADO LARGO BUENOS AIRES",
        "precio": 77280
    },
    "813143009": {
        "nombre": "7-8 CON CAPUCHA CHENOA",
        "precio": 61990
    },
    "813122010": {
        "nombre": "CHAQUETA MALENA",
        "precio": 129300
    },
    "813134051": {
        "nombre": "CAMISA OLIVOS CUERO",
        "precio": 360000
    },
    "813160000": {
        "nombre": "SACO JULIA",
        "precio": 210000
    },
    "813172002": {
        "nombre": "CAMISA MONTSERRAT NAPA DE CABRA",
        "precio": 4300
    },
    "813500003": {
        "nombre": "CAMISACO SIERRA MORENA",
        "precio": 1350
    },
    "813500004": {
        "nombre": "VESTIDO DE LAS CAÑAS",
        "precio": 1300
    },
    "813506000": {
        "nombre": "CHAQUETA VILMA",
        "precio": 120600
    },
    "813506001": {
        "nombre": "CAMISACO MARGARITA",
        "precio": 89990
    },
    "813521000": {
        "nombre": "BLAZER GRECIA",
        "precio": 215500
    },
    "813522000": {
        "nombre": "CAMISACO MARGARITA",
        "precio": 114500
    },
    "813533000": {
        "nombre": "MONTGOMERY CON CAPUCHA SÍMIL CORDERITO",
        "precio": 30960
    },
    "813533002": {
        "nombre": "TAPADO LULES  CORDERITO C / SOLAPA",
        "precio": 29520
    },
    "813533003": {
        "nombre": "TAPADO MONTEROS CUELLO A LA BASE ALGODÓN C/ CORDERITO",
        "precio": 11480
    },
    "813533004": {
        "nombre": "CHALECO ANIZ MUJER  JERSEY/PIEL",
        "precio": 5180
    },
    "813536000": {
        "nombre": "BLAZER CRUZADO MIA",
        "precio": 160400
    },
    "813540000": {
        "nombre": "SACO MALVA",
        "precio": 184000
    },
    "813543000": {
        "nombre": "BLAZER MAGNOLIA",
        "precio": 227600
    },
    "813543001": {
        "nombre": "CHALECO AMORE",
        "precio": 134100
    },
    "813543002": {
        "nombre": "CHALECO AZALEA LINO",
        "precio": 125800
    },
    "812106094": {
        "nombre": "PANTALÓN ARRAYÁN",
        "precio": 95000
    },
    "812106095": {
        "nombre": "PANTALÓN JULIETA",
        "precio": 79500
    },
    "812106098": {
        "nombre": "BERMUDA TERESITA",
        "precio": 49500
    },
    "812106081": {
        "nombre": "PANTALÓN AZALEA",
        "precio": 120000
    },
    "812106082": {
        "nombre": "PANTALÓN MARGARITA SASTRERO",
        "precio": 125000
    },
    "812106083": {
        "nombre": "PANTALÓN ELISA",
        "precio": 119100
    },
    "812106084": {
        "nombre": "PANTALÓN CARGO SASTRERO KITTY",
        "precio": 130000
    },
    "812106085": {
        "nombre": "PANTALÓN CARGO KITTY",
        "precio": 105000
    },
    "812106087": {
        "nombre": "PANTALÓN MALVA",
        "precio": 89700
    },
    "812106089": {
        "nombre": "PANTALÓN JULIA SASTRERO",
        "precio": 145000
    },
    "812106090": {
        "nombre": "PANTALÓN JULIA TWILL",
        "precio": 130000
    },
    "812106091": {
        "nombre": "PANTALÓN CAMPANILLA",
        "precio": 125000
    },
    "812106092": {
        "nombre": "PANTALÓN MORA",
        "precio": 62000
    },
    "812106024": {
        "nombre": "BABUCHA HORTENSIA SEDA TEXTURADA",
        "precio": 12120
    },
    "812101002": {
        "nombre": "PANTALÓN ROCIO CHINO",
        "precio": 65900
    },
    "812101003": {
        "nombre": "PANTALÓN CARGO JURAMENTO",
        "precio": 82400
    },
    "812101005": {
        "nombre": "PANTALÓN GUADALUPE GABARDINA FLAME",
        "precio": 79800
    },
    "812106026": {
        "nombre": "PANTALÓN FOTINIA CON FRUNCE CINTURA",
        "precio": 12720
    },
    "812106027": {
        "nombre": "BABUCHA HORTENSIA",
        "precio": 12720
    },
    "812106028": {
        "nombre": "PANTALÓN LAUREN",
        "precio": 14160
    },
    "812106029": {
        "nombre": "PANTALÓN KALILA LINO",
        "precio": 12960
    },
    "812106030": {
        "nombre": "PANTALÓN KALILA SEDA",
        "precio": 13320
    },
    "812106031": {
        "nombre": "PANTALÓN KALILA SATEN",
        "precio": 12720
    },
    "812106032": {
        "nombre": "PANTALÓN LORENZA ANCHO LINO",
        "precio": 14380
    },
    "812106033": {
        "nombre": "PANTALÓN LORENZA ANCHO SATEN",
        "precio": 13200
    },
    "812106034": {
        "nombre": "PANTALÓN LORENZA ANCHO RAYADA",
        "precio": 13600
    },
    "812106035": {
        "nombre": "PANTALÓN MINERVA SEDA RAYADA",
        "precio": 13560
    },
    "812106036": {
        "nombre": "PANTALÓN MINERVA LINO",
        "precio": 13440
    },
    "812106037": {
        "nombre": "PANTALÓN MINERVA SATEN",
        "precio": 12480
    },
    "812106038": {
        "nombre": "BERMUDA HELENA (CONJUNTO HELENA) LINO",
        "precio": 8640
    },
    "812106039": {
        "nombre": "BERMUDA HELENA (CONJUNTO HELENA) SATEN",
        "precio": 7680
    },
    "812106040": {
        "nombre": "PANTALÓN KALILA VOILE FLOW",
        "precio": 12720
    },
    "812106041": {
        "nombre": "PANTALÓN LORENZA ANCHO VOILE FLOW",
        "precio": 13200
    },
    "812106042": {
        "nombre": "PANTALÓN MINERVA VOILE FLOW",
        "precio": 12240
    },
    "812106043": {
        "nombre": "BERMUDA HELENA (CONJUNTO HELENA) VOILE FLOW",
        "precio": 7680
    },
    "812106062": {
        "nombre": "PANTALÓN SASTRERO ORNELLA",
        "precio": 91300
    },
    "812101004": {
        "nombre": "SHORT LUCIANA",
        "precio": 65000
    },
    "812106063": {
        "nombre": "PANTALÓN TRINIDAD",
        "precio": 89500
    },
    "812106066": {
        "nombre": "FALDA JOSEFINA",
        "precio": 22540
    },
    "812106067": {
        "nombre": "BABUCHA HORTENSIA BENGALINA",
        "precio": 59100
    },
    "812106068": {
        "nombre": "BABUCHA HORTENSIA",
        "precio": 25720
    },
    "812106069": {
        "nombre": "PANTALÓN CAMELIA",
        "precio": 91800
    },
    "812106064": {
        "nombre": "PANTALÓN MELISA",
        "precio": 29790
    },
    "812106065": {
        "nombre": "FALDA JOSEFINA",
        "precio": 28980
    },
    "812106070": {
        "nombre": "PANTALÓN ERNESTINA",
        "precio": 55300
    },
    "812106071": {
        "nombre": "PANTALÓN MELISA",
        "precio": 125000
    },
    "812106072": {
        "nombre": "PANTALÓN MELISA",
        "precio": 82600
    },
    "812106073": {
        "nombre": "SHORT AZUCENA",
        "precio": 18000
    },
    "812106074": {
        "nombre": "PANTALÓN CARGO FLORA",
        "precio": 48200
    },
    "811632134": {
        "nombre": "CAMPERA SAFORCADA M.REVERS.",
        "precio": 4800
    },
    "811544111": {
        "nombre": "BLUSA SORAYA",
        "precio": 54400
    },
    "812142000": {
        "nombre": "PANTALÓN LAUREN PALAZO",
        "precio": 13420
    },
    "812142001": {
        "nombre": "PANTALÓN FOTINIA CON FRUNCE CINTURA",
        "precio": 16900
    },
    "812142002": {
        "nombre": "BABUCHA HORTENSIA SIMIL CUERO",
        "precio": 5630
    },
    "812106049": {
        "nombre": "BABUCHA HORTENSIA",
        "precio": 9480
    },
    "812106050": {
        "nombre": "PANTALÓN LORENZA",
        "precio": 17900
    },
    "812106051": {
        "nombre": "PANTALÓN KAKILA",
        "precio": 8860
    },
    "812106052": {
        "nombre": "PANTALÓN KAKILA",
        "precio": 10680
    },
    "812122216": {
        "nombre": "PANTALÓN POSADAS DENIM",
        "precio": 105000
    },
    "812122217": {
        "nombre": "PANTALÓN POSADAS BULL",
        "precio": 110000
    },
    "812122218": {
        "nombre": "PANTALÓN JARA",
        "precio": 99000
    },
    "812122219": {
        "nombre": "PANTALÓN CAMILA DENIM",
        "precio": 115000
    },
    "812122220": {
        "nombre": "PANTALÓN NARDO",
        "precio": 125000
    },
    "812122221": {
        "nombre": "PANTALÓN JARA BULL",
        "precio": 95000
    },
    "812122222": {
        "nombre": "PANTALÓN BELLA",
        "precio": 99500
    },
    "812122223": {
        "nombre": "SHORT INDIANA",
        "precio": 79500
    },
    "812122214": {
        "nombre": "PANTALÓN CAMILA BULL",
        "precio": 115000
    },
    "812506029": {
        "nombre": "PANTALÓN FLORA CARGO",
        "precio": 70800
    },
    "812543001": {
        "nombre": "CAPRI ERNESTINA",
        "precio": 18360
    },
    "812543002": {
        "nombre": "FALDA AURORA",
        "precio": 13920
    },
    "812543003": {
        "nombre": "PANTALÓN LOURDES LINO",
        "precio": 53550
    },
    "812543004": {
        "nombre": "PANTALÓN OFELIA LINO",
        "precio": 22080
    },
    "812543005": {
        "nombre": "PANTALÓN OFELIA LINO RAYADO",
        "precio": 22080
    },
    "812543006": {
        "nombre": "PANTALÓN TRINIDAD",
        "precio": 22200
    },
    "812543007": {
        "nombre": "PANTALÓN ORNELLA LINO",
        "precio": 105800
    },
    "812543008": {
        "nombre": "PANTALÓN TERESA",
        "precio": 105600
    },
    "911118005": {
        "nombre": "BUZO ALAN FRISA RAY. ESTAMPADO",
        "precio": 10240
    },
    "911118006": {
        "nombre": "BUZO CAMILA FRISA FANTASIA",
        "precio": 800
    },
    "912139012": {
        "nombre": "BERMUDA RUSTICO ESCOLAR",
        "precio": 24000
    },
    "912139013": {
        "nombre": "PANTALÓN LEONESA JOGGING",
        "precio": 34100
    },
    "911118026": {
        "nombre": "BUZO ESTANI CON CAPUCHA BASICO",
        "precio": 27900
    },
    "911118027": {
        "nombre": "BUZO MARIAN RAYADO",
        "precio": 4230
    },
    "911122008": {
        "nombre": "REMERA MICAELA INTERLOCK  ESTAMP.",
        "precio": 350
    },
    "911122009": {
        "nombre": "VESTIDO VICTORIA FIBRANA FANT.",
        "precio": 5720
    },
    "911122010": {
        "nombre": "REMERA ROSALIA",
        "precio": 350
    },
    "911122012": {
        "nombre": "MUSCULOSA ANUDADA IRIS",
        "precio": 300
    },
    "911122013": {
        "nombre": "REMERA ANGELICA",
        "precio": 350
    },
    "911122016": {
        "nombre": "MONO ALHELI",
        "precio": 600
    },
    "911122017": {
        "nombre": "REMERA OLIVER",
        "precio": 430
    },
    "911122018": {
        "nombre": "MUSCULOSA AMADEO",
        "precio": 310
    },
    "911122019": {
        "nombre": "REMERA LISA ML",
        "precio": 310
    },
    "911122020": {
        "nombre": "MUSCULOSA HOLA",
        "precio": 580
    },
    "911122022": {
        "nombre": "REMERA LISA CON VOLADO EN V LISA",
        "precio": 600
    },
    "911122023": {
        "nombre": "REMERA CON VOALDO EN V TELA ESTAMPADA",
        "precio": 650
    },
    "911122024": {
        "nombre": "REMERA BASICA CON HOMBRO CAIDO",
        "precio": 530
    },
    "911122025": {
        "nombre": "REMERA CON VOLADOS ABAJO",
        "precio": 700
    },
    "911122026": {
        "nombre": "VESTIDO ABRIL M/L",
        "precio": 31800
    },
    "911122211": {
        "nombre": "MUSCULOSA RAMILLETE",
        "precio": 14500
    },
    "911122215": {
        "nombre": "REMERA BRUNO",
        "precio": 24000
    },
    "911122216": {
        "nombre": "REMERA DANTE",
        "precio": 27600
    },
    "911122217": {
        "nombre": "REMERA GAEL",
        "precio": 19800
    },
    "911122218": {
        "nombre": "REMERA NOA",
        "precio": 14500
    },
    "911122219": {
        "nombre": "REMRA DANI",
        "precio": 20000
    },
    "911122220": {
        "nombre": "REMERA CRUZ",
        "precio": 27000
    },
    "911122221": {
        "nombre": "REMERA RENÉ",
        "precio": 19800
    },
    "911122222": {
        "nombre": "REMERA JADE",
        "precio": 19800
    },
    "911122223": {
        "nombre": "REMERA CRIS",
        "precio": 16400
    },
    "911122224": {
        "nombre": "REMERA ADA",
        "precio": 24500
    },
    "911122225": {
        "nombre": "REMERA MIA",
        "precio": 18400
    },
    "911122226": {
        "nombre": "JUMPER EMMA DENIM",
        "precio": 42600
    },
    "911122228": {
        "nombre": "CAMPERA EMI",
        "precio": 41400
    },
    "911122229": {
        "nombre": "BUZO MORGAN",
        "precio": 38200
    },
    "911122230": {
        "nombre": "CARDIGAN FAUSTO",
        "precio": 42800
    },
    "911122231": {
        "nombre": "BUZO CIRO",
        "precio": 31100
    },
    "911122233": {
        "nombre": "REMERA NATIVA",
        "precio": 19800
    },
    "911122234": {
        "nombre": "REMERA MARILÓ",
        "precio": 19800
    },
    "911122235": {
        "nombre": "REMERA AURORA",
        "precio": 24000
    },
    "911122236": {
        "nombre": "BUZO ESTAMPADO PAMPERO",
        "precio": 39800
    },
    "911122237": {
        "nombre": "VESTIDO LUCERO",
        "precio": 45100
    },
    "911122238": {
        "nombre": "VESTIDO MALVÓN",
        "precio": 49500
    },
    "911122239": {
        "nombre": "MONO MARINA DENIM",
        "precio": 45000
    },
    "911122240": {
        "nombre": "VESTIDO FLOR RAYADO",
        "precio": 47000
    },
    "911122241": {
        "nombre": "REMERA PAMPERO",
        "precio": 19100
    },
    "911122242": {
        "nombre": "REMERA GAEL",
        "precio": 22400
    },
    "911122243": {
        "nombre": "REMERA SAUCE",
        "precio": 17300
    },
    "911122244": {
        "nombre": "MUSCULOSA SILVESTRE",
        "precio": 23000
    },
    "911122245": {
        "nombre": "CANGURO TALAR",
        "precio": 47500
    },
    "911122246": {
        "nombre": "REMERA DANTE",
        "precio": 19400
    },
    "911122247": {
        "nombre": "REMERA ARENAL",
        "precio": 23500
    },
    "911138004": {
        "nombre": "REMERA POLO FER PIQUE",
        "precio": 35500
    },
    "911122030": {
        "nombre": "REMERA BASICA LISA CON ESTAMPA",
        "precio": 550
    },
    "911122031": {
        "nombre": "REMERA CON SOBREMANGA",
        "precio": 530
    },
    "911122197": {
        "nombre": "SUDADERA DANIEL",
        "precio": 17000
    },
    "911122201": {
        "nombre": "REMERA RUTA 40",
        "precio": 16100
    },
    "911122202": {
        "nombre": "REMERA PINCELADAS",
        "precio": 19100
    },
    "911122203": {
        "nombre": "REMERA PAMPERO ORIGINAL",
        "precio": 19800
    },
    "911122204": {
        "nombre": "REMERA KAI",
        "precio": 16400
    },
    "911122205": {
        "nombre": "REMERA JANO",
        "precio": 12200
    },
    "911122206": {
        "nombre": "MUSCULOSA LUCIO",
        "precio": 13200
    },
    "911122207": {
        "nombre": "BLUSA MICAELA",
        "precio": 25300
    },
    "911122208": {
        "nombre": "REMERA FRUTILLAS",
        "precio": 15900
    },
    "911122209": {
        "nombre": "REMERA RAMILLETE",
        "precio": 18400
    },
    "911122210": {
        "nombre": "REMERA CORAZONES",
        "precio": 17100
    },
    "911122027": {
        "nombre": "REMERA MANGA RANGLAN COMBINADA",
        "precio": 530
    },
    "911122028": {
        "nombre": "BASICA RAYADA CON BORDADOR V",
        "precio": 595
    },
    "911122029": {
        "nombre": "REMERA BASICA LISA CON ESTAMPA",
        "precio": 3390
    },
    "911139000": {
        "nombre": "BUZO DEGRADE",
        "precio": 570
    },
    "911139001": {
        "nombre": "CANGURO FLORINDA",
        "precio": 660
    },
    "911139002": {
        "nombre": "CANGURO HUMBERTO RUSTICO",
        "precio": 860
    },
    "911139003": {
        "nombre": "BUZO SELFIE",
        "precio": 5500
    },
    "911139004": {
        "nombre": "BUZO RUSTICO",
        "precio": 2100
    },
    "911139005": {
        "nombre": "BUZO RUSTICO",
        "precio": 34500
    },
    "911139006": {
        "nombre": "CANGURO RUSTICO",
        "precio": 43000
    },
    "911139007": {
        "nombre": "CANGURO CLOTILDE RUSTICO",
        "precio": 42400
    },
    "911139008": {
        "nombre": "VESTIDO REMERON RUSTICO",
        "precio": 4900
    },
    "911139009": {
        "nombre": "BUZO CON VOLADOS",
        "precio": 5520
    },
    "911139010": {
        "nombre": "BUZO ESTAMPADO",
        "precio": 2100
    },
    "911139011": {
        "nombre": "CAMPERA CANGURO",
        "precio": 1380
    },
    "911139012": {
        "nombre": "BERMUDA DANIEL ESTAMPADA",
        "precio": 5590
    },
    "911139017": {
        "nombre": "BUZO FLOR",
        "precio": 8210
    },
    "911139018": {
        "nombre": "BUZO BATIK RUSTICO",
        "precio": 7320
    },
    "911139019": {
        "nombre": "BUZO BASICO",
        "precio": 5760
    },
    "911139020": {
        "nombre": "BUZO ESTAMPADO RUSTICO",
        "precio": 12200
    },
    "911139022": {
        "nombre": "BUZO COARAZON",
        "precio": 35000
    },
    "911139023": {
        "nombre": "BUZO RAYADO",
        "precio": 33000
    },
    "911139024": {
        "nombre": "BUZO BASICO CON CAPUCHA",
        "precio": 30600
    },
    "911122038": {
        "nombre": "REMERA FLORES",
        "precio": 4990
    },
    "911139013": {
        "nombre": "CANGURO EDU RUSTICO LISO",
        "precio": 42400
    },
    "911139014": {
        "nombre": "CANGURO JOACO CON CIERRE Y CAPUCHA",
        "precio": 15700
    },
    "911139015": {
        "nombre": "BUZO ESTANI CAMUFLADO",
        "precio": 8900
    },
    "911122039": {
        "nombre": "REMERA ESCUCHA TU CORAZON",
        "precio": 4990
    },
    "911122040": {
        "nombre": "REMERA CORAZONES",
        "precio": 915
    },
    "911122041": {
        "nombre": "REMERA LLAMA",
        "precio": 940
    },
    "911122042": {
        "nombre": "REMERA ATRAPASUEÑOS",
        "precio": 4990
    },
    "911122043": {
        "nombre": "REMERA LOVE",
        "precio": 4990
    },
    "911122045": {
        "nombre": "REMERA CASCO SKATE MANGA COMBINADA",
        "precio": 870
    },
    "911122046": {
        "nombre": "REMERA CANCHA BASQUET MANGA RANLGAN",
        "precio": 1600
    },
    "911122047": {
        "nombre": "REMERA ARO BASQUET MANGA CORTA",
        "precio": 1600
    },
    "911122048": {
        "nombre": "REMERA SKATES",
        "precio": 1600
    },
    "911122050": {
        "nombre": "REMERA SOS",
        "precio": 1600
    },
    "911122051": {
        "nombre": "REMERA ACUARELA",
        "precio": 1250
    },
    "911122052": {
        "nombre": "REMERA BOLSILLO",
        "precio": 1700
    },
    "911122053": {
        "nombre": "REMERA LIMONADA",
        "precio": 1700
    },
    "911122054": {
        "nombre": "MUSCULOSA FLOR CHINA",
        "precio": 3100
    },
    "911122055": {
        "nombre": "REMERA ATARDECER",
        "precio": 3390
    },
    "911122056": {
        "nombre": "MUSCULOSA CORTA MORLEY",
        "precio": 1550
    },
    "911122057": {
        "nombre": "REMERA AMOR",
        "precio": 1700
    },
    "911122058": {
        "nombre": "MUSCULOSA PERICA",
        "precio": 12500
    },
    "911122059": {
        "nombre": "BUZO CORAZÓN",
        "precio": 6500
    },
    "911122060": {
        "nombre": "BUZO PARAISO",
        "precio": 6500
    },
    "911122061": {
        "nombre": "VESTIDO VOLADOS",
        "precio": 4500
    },
    "911122062": {
        "nombre": "VESTIDO ESTRELLA",
        "precio": 5500
    },
    "911122063": {
        "nombre": "VESTIDO RUSTICO",
        "precio": 5590
    },
    "911122064": {
        "nombre": "ENTERITO STELLA",
        "precio": 5500
    },
    "911122065": {
        "nombre": "VESTIDO DENIM",
        "precio": 1530
    },
    "911122066": {
        "nombre": "VESTIDO BRODERIE",
        "precio": 62100
    },
    "911122067": {
        "nombre": "VESIDO VOILE BORDADO",
        "precio": 10350
    },
    "911122068": {
        "nombre": "REMERA TIBURON",
        "precio": 1250
    },
    "911122069": {
        "nombre": "REMERA MI MUNDO",
        "precio": 1250
    },
    "911122070": {
        "nombre": "REMERA GORRAS",
        "precio": 1250
    },
    "911122071": {
        "nombre": "REMERA TABLA SURF",
        "precio": 1330
    },
    "911122072": {
        "nombre": "REMERA ANANA",
        "precio": 1700
    },
    "911122073": {
        "nombre": "REMERA SKATER",
        "precio": 1250
    },
    "911122074": {
        "nombre": "REMERA RAYADA",
        "precio": 1250
    },
    "911122075": {
        "nombre": "MUSCULOSA PLAYA",
        "precio": 5500
    },
    "911122076": {
        "nombre": "REMERA CON BOLSILLO",
        "precio": 1900
    },
    "911122077": {
        "nombre": "BUZO SKATE",
        "precio": 8900
    },
    "911122078": {
        "nombre": "BUZO CANGURO",
        "precio": 1990
    },
    "911122079": {
        "nombre": "PIJAMA NIÑOS CORTO",
        "precio": 1550
    },
    "911122080": {
        "nombre": "PIJAMA NIÑOS LARGO",
        "precio": 1650
    },
    "911122081": {
        "nombre": "REMERA SUEÑO VERANO",
        "precio": 6700
    },
    "911122082": {
        "nombre": "REMERA UNIVERSO",
        "precio": 3390
    },
    "911122083": {
        "nombre": "REMERA VIBRA A TU RITMO",
        "precio": 4900
    },
    "911122084": {
        "nombre": "REMERA ARCO IRIS",
        "precio": 3490
    },
    "911122085": {
        "nombre": "REMERA CORAZON",
        "precio": 3390
    },
    "911122086": {
        "nombre": "REMERA ENCAJE DELFI",
        "precio": 6700
    },
    "911122087": {
        "nombre": "MUSCULOSA LENTEJUELAS",
        "precio": 4700
    },
    "911122088": {
        "nombre": "MUSCULOSA VOLADO ENCAJE",
        "precio": 4900
    },
    "911122089": {
        "nombre": "BUZO ESTRELLA",
        "precio": 6500
    },
    "911122090": {
        "nombre": "BUZO CORTO ESTAMPADO",
        "precio": 7980
    },
    "911122091": {
        "nombre": "REMERA VACACIONES",
        "precio": 3390
    },
    "911122093": {
        "nombre": "REMERA JUEGO",
        "precio": 2100
    },
    "911122094": {
        "nombre": "REMERA SKATE",
        "precio": 3390
    },
    "911122095": {
        "nombre": "REMERA ROCK",
        "precio": 3900
    },
    "911122096": {
        "nombre": "REMERA ESTAMPADA",
        "precio": 14500
    },
    "911122097": {
        "nombre": "MUSCULOSA SURF",
        "precio": 5500
    },
    "911122173": {
        "nombre": "BUZO RAYADO",
        "precio": 35000
    },
    "911122178": {
        "nombre": "REMERA MARIPOSAS",
        "precio": 16500
    },
    "911122179": {
        "nombre": "REMERA UNICORNIO MULTICOLOR",
        "precio": 15200
    },
    "911122180": {
        "nombre": "BUZO CON CAPUCHA CORAZONES",
        "precio": 25500
    },
    "911122190": {
        "nombre": "REMERA SIERRA",
        "precio": 17800
    },
    "911122192": {
        "nombre": "BUZO MATI CON CAPUCHA",
        "precio": 27900
    },
    "911501000": {
        "nombre": "BUZO JUANA M/RANGLAN COMBINADA",
        "precio": 420
    },
    "911501001": {
        "nombre": "BUZO CAMUFLADO JUAN",
        "precio": 790
    },
    "911122036": {
        "nombre": "REMERA RAYADA LEO",
        "precio": 700
    },
    "911124014": {
        "nombre": "VESTIDO FLOR - POPLIN",
        "precio": 42800
    },
    "911139029": {
        "nombre": "BUZO CORAZONES",
        "precio": 35000
    },
    "911139030": {
        "nombre": "BUZO HOLGADO",
        "precio": 29500
    },
    "911139031": {
        "nombre": "BUZO ANTONIO",
        "precio": 36400
    },
    "911139032": {
        "nombre": "BUZO RUTA 40",
        "precio": 33800
    },
    "911140011": {
        "nombre": "REMERA MAGDA M/C ESTAMPADA",
        "precio": 220
    },
    "911140012": {
        "nombre": "REMERA MAGDA M/L ESTAMPADA",
        "precio": 290
    },
    "911140017": {
        "nombre": "REMERA MAGDA M/L JERSEY",
        "precio": 20500
    },
    "911140020": {
        "nombre": "REMERA VALENTINA N. M/C JERSEY FANT.",
        "precio": 200
    },
    "911140021": {
        "nombre": "REMERA MARTIN N. M/C ESTAMPA",
        "precio": 3390
    },
    "911140023": {
        "nombre": "REMERA LUIS N. M/C ESTAMPADA",
        "precio": 270
    },
    "911140024": {
        "nombre": "MUSCULOSA SOFIA N. ESTAMP. ARBOL",
        "precio": 190
    },
    "911140025": {
        "nombre": "MUSCULOSA OCTAVIO N. ESTAMPA TABLA",
        "precio": 2500
    },
    "911140029": {
        "nombre": "REMERA SIMO M/L ESTAMP.",
        "precio": 270
    },
    "911140030": {
        "nombre": "REMERA RAMIRO M/C CAMOUF.",
        "precio": 325
    },
    "911140032": {
        "nombre": "REMERA CEIBO M/L",
        "precio": 330
    },
    "911140034": {
        "nombre": "CAMPERA MALVINA BOMBER",
        "precio": 1000
    },
    "911140035": {
        "nombre": "REMERA  TORINO",
        "precio": 320
    },
    "911140036": {
        "nombre": "REMERA ABECEDARIO",
        "precio": 340
    },
    "911140037": {
        "nombre": "REMERA  CIENCIA",
        "precio": 320
    },
    "911140038": {
        "nombre": "REMERA VICENTE",
        "precio": 350
    },
    "911140039": {
        "nombre": "CHOMBA PATRICIO M/L",
        "precio": 33000
    },
    "911140040": {
        "nombre": "REMERA ISA 3 BOTONES",
        "precio": 2500
    },
    "911140042": {
        "nombre": "MUSCULOSA VIOLETA",
        "precio": 3100
    },
    "911140043": {
        "nombre": "REMERA JACINTO",
        "precio": 580
    },
    "911140044": {
        "nombre": "REMERA LORETO",
        "precio": 1250
    },
    "911140045": {
        "nombre": "REMERA BELTRAN",
        "precio": 430
    },
    "911140046": {
        "nombre": "REMERA ALEJO",
        "precio": 1130
    },
    "911140047": {
        "nombre": "MUSCULOSA BARTOLOME",
        "precio": 300
    },
    "911140049": {
        "nombre": "CHOMBA ANIBAL",
        "precio": 39000
    },
    "911140050": {
        "nombre": "REMERA PASTELES",
        "precio": 365
    },
    "911140051": {
        "nombre": "REMERA SUENIOS",
        "precio": 550
    },
    "911140052": {
        "nombre": "REMERA AMIGOS",
        "precio": 340
    },
    "911140053": {
        "nombre": "REMERA AEROSOLES",
        "precio": 1700
    },
    "911140055": {
        "nombre": "REMERA SKATERS",
        "precio": 340
    },
    "911140060": {
        "nombre": "REMERA BASICA CON BORDADO",
        "precio": 580
    },
    "911140061": {
        "nombre": "REMERA RAYADA UNICORNIO",
        "precio": 3990
    },
    "911140062": {
        "nombre": "REMERA FRUTAS",
        "precio": 1700
    },
    "911140063": {
        "nombre": "REMERA HELADO",
        "precio": 1700
    },
    "911140064": {
        "nombre": "REMERA ANANA HOLI",
        "precio": 1700
    },
    "911140065": {
        "nombre": "MUSCULOSA HELADOS",
        "precio": 860
    },
    "911140066": {
        "nombre": "VESTIDO PLAYERO",
        "precio": 5500
    },
    "911140067": {
        "nombre": "REMERA BASICA CON BOLSILLO",
        "precio": 3990
    },
    "911140068": {
        "nombre": "REMERA GUARDAVIDAS",
        "precio": 870
    },
    "911140069": {
        "nombre": "REMERA HOLIDAY",
        "precio": 3390
    },
    "911508001": {
        "nombre": "VESTIDO CORAZONES",
        "precio": 1900
    },
    "911508002": {
        "nombre": "REMERA BASICA LISA X2 ( PACK)",
        "precio": 5000
    },
    "911508003": {
        "nombre": "VESTIDO MARIPOSAS",
        "precio": 1600
    },
    "911508004": {
        "nombre": "VESTIDO GATITOS",
        "precio": 620
    },
    "911508006": {
        "nombre": "VESTIDO RAYAS",
        "precio": 1600
    },
    "911508007": {
        "nombre": "VESTIDO CISNE",
        "precio": 1900
    },
    "911513000": {
        "nombre": "VESTIDO LAURA N. JERSEY FANTASIA",
        "precio": 330
    },
    "911514004": {
        "nombre": "SWEATER BRISA",
        "precio": 32200
    },
    "911520010": {
        "nombre": "REMERON CLARI N C/ESTAMPA",
        "precio": 3990
    },
    "911520011": {
        "nombre": "MUSCULOSA JESI N DEPORTIVA.CON BOLSILLOS",
        "precio": 3590
    },
    "912101014": {
        "nombre": "PANTALÓN LUCA JOGGER GAB",
        "precio": 48500
    },
    "911140070": {
        "nombre": "REMERA ROCK STAR",
        "precio": 1900
    },
    "911140071": {
        "nombre": "REMERA RAYADA",
        "precio": 720
    },
    "911140072": {
        "nombre": "REMERA SURFING",
        "precio": 720
    },
    "911140073": {
        "nombre": "REMERA CAMIONETA",
        "precio": 950
    },
    "911506004": {
        "nombre": "VESTIDO MAGNOLIA",
        "precio": 1900
    },
    "911508000": {
        "nombre": "VESTIDO ALEGRIA",
        "precio": 5720
    },
    "912106003": {
        "nombre": "CALZA MARGARITA LANILLA FANTASIA",
        "precio": 290
    },
    "911141003": {
        "nombre": "BUZO MICROPOLAR ESTAMPADO",
        "precio": 1990
    },
    "911141004": {
        "nombre": "BUZO MICROPOLAR ESTAMPADO",
        "precio": 950
    },
    "911141005": {
        "nombre": "BUZO MICROPOLAR LISO",
        "precio": 29500
    },
    "911141006": {
        "nombre": "BUZO MICROPOLAR COMBINADO",
        "precio": 1050
    },
    "911141007": {
        "nombre": "BUZO MICROPOLAR FANTASIA",
        "precio": 28800
    },
    "911141008": {
        "nombre": "BUZO MICROPOLAR COMBINADO",
        "precio": 1890
    },
    "911141009": {
        "nombre": "CAMPERITA MICROPOLAR CON PIEL",
        "precio": 6900
    },
    "911141010": {
        "nombre": "BUZO MICROPOLAR COMBINADO",
        "precio": 5990
    },
    "911141011": {
        "nombre": "CAMPERITA MICROPOLAR CON PIEL",
        "precio": 3110
    },
    "911141012": {
        "nombre": "BUZO MILI MICROPOLAR ESTAMPADO",
        "precio": 6250
    },
    "911141013": {
        "nombre": "CAMPERA PEPO MICROPOLAR CON PIEL",
        "precio": 12880
    },
    "911147000": {
        "nombre": "REMERA SANDIA",
        "precio": 15200
    },
    "911147001": {
        "nombre": "MUSCULOSA BASICA MORLEY",
        "precio": 11800
    },
    "911148049": {
        "nombre": "VESTIDO VOLADO",
        "precio": 970
    },
    "911166001": {
        "nombre": "VESTIDO MARIA N FIBRANA FANTASIA",
        "precio": 1600
    },
    "911166002": {
        "nombre": "VESTIDO VERO",
        "precio": 510
    },
    "911166003": {
        "nombre": "MUSCULOSA BÁSICA",
        "precio": 15000
    },
    "911166004": {
        "nombre": "REMERA MORA",
        "precio": 18400
    },
    "911168001": {
        "nombre": "VESTIDO CELESTE N. JERSEY",
        "precio": 450
    },
    "911168002": {
        "nombre": "REMERA MARIPOSA M/L",
        "precio": 320
    },
    "911168003": {
        "nombre": "REMERA MELISA",
        "precio": 360
    },
    "911168004": {
        "nombre": "REMERA LILA",
        "precio": 340
    },
    "911168005": {
        "nombre": "MUSCULOSA FRUTAL",
        "precio": 1550
    },
    "911168007": {
        "nombre": "REMERA RUBEN",
        "precio": 1900
    },
    "911168008": {
        "nombre": "REMERA MUNDO",
        "precio": 550
    },
    "911168009": {
        "nombre": "REMARA MUSICA",
        "precio": 1600
    },
    "911168010": {
        "nombre": "REMERA UNICORNIO",
        "precio": 700
    },
    "911168012": {
        "nombre": "REMERA CORAZON FLORES",
        "precio": 700
    },
    "911168013": {
        "nombre": "REMERA CORAZON RAYAS",
        "precio": 450
    },
    "911168014": {
        "nombre": "REMERA CORAZON HOJAS",
        "precio": 860
    },
    "911168015": {
        "nombre": "REMERA  MANGA LARGA CON VOLADO",
        "precio": 495
    },
    "911168016": {
        "nombre": "MUSCULOSA BASICA FLAME",
        "precio": 6700
    },
    "911169000": {
        "nombre": "REMERA FLOR",
        "precio": 15200
    },
    "911169001": {
        "nombre": "REMERA KIRA",
        "precio": 14300
    },
    "911169002": {
        "nombre": "REMERA VELERO",
        "precio": 16100
    },
    "911140101": {
        "nombre": "REMERA RODRIGOM/C BOL. ESTAMPADO",
        "precio": 230
    },
    "911140102": {
        "nombre": "REMERA LUIS N M/C FANTASIA",
        "precio": 290
    },
    "911140103": {
        "nombre": "MUSCULOSA CIRIO NIÑO ESTAMPADA",
        "precio": 2500
    },
    "911140105": {
        "nombre": "REMERA MOLI N FANTASIA C/ESTAMPA",
        "precio": 1550
    },
    "911140106": {
        "nombre": "MUSUCLOSA ALONDRA C/ESTAMPA",
        "precio": 3100
    },
    "911140110": {
        "nombre": "REMERA ARCO IRIS",
        "precio": 700
    },
    "911140111": {
        "nombre": "MUSCULOSA BASICA CON BOLSILLO",
        "precio": 3100
    },
    "911140112": {
        "nombre": "VESTIDO MANCHAS",
        "precio": 580
    },
    "911140114": {
        "nombre": "REMERA MONO",
        "precio": 1250
    },
    "911140159": {
        "nombre": "VESTIDO PAULA ESTAMPADO",
        "precio": 6170
    },
    "911141000": {
        "nombre": "BUZO MICROPOLAR CAMUFLADO",
        "precio": 480
    },
    "911141001": {
        "nombre": "CHALECO MICROPOLAR",
        "precio": 30500
    },
    "913551000": {
        "nombre": "BUZO LUCIA N RUSTICO ESTAMPADO",
        "precio": 1650
    },
    "913141000": {
        "nombre": "CHALECO AGUS MICROPOLAR",
        "precio": 1350
    },
    "913212142": {
        "nombre": "CAMPERA PATO USX",
        "precio": 40950
    },
    "U45122143": {
        "nombre": "SET DE REPASADORES | LÍNEA ARGENTINA",
        "precio": 22000
    },
    "U41104000": {
        "nombre": "FALDÓN DENIM",
        "precio": 38000
    },
    "U45122144": {
        "nombre": "SET DE REPASADORES RAYAS",
        "precio": 33500
    },
    "U45122145": {
        "nombre": "YERBERA RAYAS",
        "precio": 27500
    },
    "U45122146": {
        "nombre": "BOLSO MATERO RAYAS",
        "precio": 62000
    },
    "U45122142": {
        "nombre": "YERBERA TEXTIL | LÍNEA ARGENTINA",
        "precio": 34500
    },
    "U82122001": {
        "nombre": "BOLSO MATERO | LÍNEA ARGENTINA",
        "precio": 71500
    },
    "U41122006": {
        "nombre": "DELANTAL UTILITARIO",
        "precio": 71500
    },
    "U41122007": {
        "nombre": "FALDÓN UTILITARIO",
        "precio": 46000
    },
    "U41122005": {
        "nombre": "DELANTAL USO INTENSIVO | LÍNEA ARGENTINA",
        "precio": 83000
    },
    "U45106019": {
        "nombre": "Mantel Antimanchas 2.50*1.80",
        "precio": 80500
    },
    "U45122140": {
        "nombre": "DELANTAL USO INTENSIVO",
        "precio": 64500
    },
    "U45122141": {
        "nombre": "REPASADORES DUO GUARDA X2",
        "precio": 25500
    },
    "U45173167": {
        "nombre": "SERVILLETERO NAVIDEÑO X4",
        "precio": 25500
    },
    "U45106002": {
        "nombre": "MANTEL ANTIMANCHAS 2.50 x 1.45 cm",
        "precio": 66000
    },
    "U45134004": {
        "nombre": "DELANTAL FOLK TIRAS CUERO",
        "precio": 79500
    },
    "U45501000": {
        "nombre": "MANTEL CAMPO",
        "precio": 40300
    },
    "U45501001": {
        "nombre": "MANTEL CUADROS 2.50 * 1.60",
        "precio": 62000
    },
    "U45501003": {
        "nombre": "SERVILLETA CUADROS x2",
        "precio": 26500
    },
    "U45501004": {
        "nombre": "SET REPASADORES CUADROS 0.45*0.45",
        "precio": 27500
    },
    "U82116003": {
        "nombre": "BOLSO MATERO",
        "precio": 51500
    },
    "U41122000": {
        "nombre": "BANDANA CHEF",
        "precio": 24000
    },
    "U45122000": {
        "nombre": "MANTEL TUSOR LIVIANO 2.5*1.5",
        "precio": 20470
    },
    "U45122002": {
        "nombre": "DELANTAL BASICO UNISEX TU",
        "precio": 40300
    },
    "U45122003": {
        "nombre": "SERVILLETAS TUSOR 0.45*0.45",
        "precio": 25500
    },
    "U45122004": {
        "nombre": "CAMINO DE GASA 1.50*0.50",
        "precio": 5980
    },
    "U45122005": {
        "nombre": "CAMINO DE GASA 2.50*0.50",
        "precio": 19600
    },
    "U45122006": {
        "nombre": "SET REPASADORES 0.45*0.45",
        "precio": 7130
    },
    "U45122007": {
        "nombre": "SET REPASADORES 0.45*0.55",
        "precio": 7130
    },
    "U45122009": {
        "nombre": "MANTEL VOLADOS 2.50 X 1.50 M",
        "precio": 25300
    },
    "U45122010": {
        "nombre": "MANTEL VOLADO 3.10*1.80",
        "precio": 85700
    },
    "U45122011": {
        "nombre": "PIE DE CAMA 2*0.6",
        "precio": 14260
    },
    "U45122012": {
        "nombre": "SET TAPA TEXTILES",
        "precio": 6670
    },
    "U45122013": {
        "nombre": "SERVILLETA GASA 0.45*0.45",
        "precio": 26900
    },
    "U45122014": {
        "nombre": "YERBERA",
        "precio": 19500
    },
    "U45122015": {
        "nombre": "SET SERVILLETERO X6 ESTRELLA",
        "precio": 19600
    },
    "U45122023": {
        "nombre": "BOLSO PICNIC",
        "precio": 71300
    },
    "U45122024": {
        "nombre": "SET DE REPASADORES HOJAS",
        "precio": 41400
    },
    "U45122025": {
        "nombre": "SET DE REPASADORES TOMATE 0.60 0.40 t",
        "precio": 18400
    },
    "U45122028": {
        "nombre": "MANTEL TUSOR LIVIANO 1.80*1.80",
        "precio": 45800
    },
    "U45122029": {
        "nombre": "MANTEL ESTAMPADO SALVIA 2.50*1.45",
        "precio": 85100
    },
    "U45122030": {
        "nombre": "CAMINO DE MESA ESTAMPA SALVIA 2.50*0.50",
        "precio": 31100
    },
    "U45122031": {
        "nombre": "SET DE REPASADORES SALVIA",
        "precio": 20700
    },
    "U45122032": {
        "nombre": "SET TAPAS TEXTILES SALVIA",
        "precio": 15700
    },
    "U45122033": {
        "nombre": "INDIVIDUAL REVERSIBLE PECES/BOTANICO",
        "precio": 66700
    },
    "U45134000": {
        "nombre": "REPASADOR NIDO ABEJA CUERO",
        "precio": 18000
    },
    "U45134001": {
        "nombre": "INDIVIDUAL CUERO",
        "precio": 14260
    },
    "U45171000": {
        "nombre": "PANERA ARPILLERA",
        "precio": 2650
    },
    "U45172000": {
        "nombre": "CAMINO DE MESA ARPILLERA",
        "precio": 24400
    },
    "U45173145": {
        "nombre": "SET SERVILLETERO ESPIRAL",
        "precio": 18500
    },
    "U11122000": {
        "nombre": "DELANTAL FOLK CON TIRAS DE CUERO",
        "precio": 11270
    },
    "U11122001": {
        "nombre": "DELANTAL NIñA- MUJER",
        "precio": 18980
    },
    "U00122000": {
        "nombre": "SET COCINA SALVIA MANOPLA/AGARRADERA",
        "precio": 17900
    },
    "845122003": {
        "nombre": "DELANTAL MUJER",
        "precio": 26500
    },
    "845122004": {
        "nombre": "DELANTAL TU SALVIA",
        "precio": 35700
    },
    "841122002": {
        "nombre": "DELANTAL FOLK GABARDINA",
        "precio": 55000
    },
    "811122200": {
        "nombre": "DELANTAL FOLK MUJER TU",
        "precio": 6160
    },
    "811122292": {
        "nombre": "CAMISA TANDIL",
        "precio": 61500
    },
    "U00158003": {
        "nombre": "CARPA 3 PERSONAS CP2002",
        "precio": 245300
    },
    "U00158005": {
        "nombre": "CARPA 4 PERSONAS CP2004",
        "precio": 349300
    },
    "U00161002": {
        "nombre": "MESA PLEGABLE 70X70  MP560",
        "precio": 213200
    },
    "U00173004": {
        "nombre": "LINTERNA LED ALTA POTENCIA USB LP8061",
        "precio": 109300
    },
    "U00173006": {
        "nombre": "LINTERNA FAROL LED ALTA POTENCIA USB LP3089",
        "precio": 46800
    },
    "U00173008": {
        "nombre": "LINTERNA FAROIL BUSCA HUELLA USB LP512",
        "precio": 119000
    },
    "U00173009": {
        "nombre": "HEADLAMP LED ALTA POTENCIA USB C/SENSOR",
        "precio": 34000
    },
    "911169003": {
        "nombre": "REMERA IGOR",
        "precio": 16100
    },
    "911170000": {
        "nombre": "PILOTIN UNISEX",
        "precio": 300
    },
    "911222140": {
        "nombre": "REMERA PAMPERO INST. NENA",
        "precio": 19000
    },
    "911223140": {
        "nombre": "REMERA LUIS M/C JERSEY.P",
        "precio": 14500
    },
    "911140115": {
        "nombre": "REMERA MUSICA",
        "precio": 800
    },
    "911140116": {
        "nombre": "REMERA 7",
        "precio": 1050
    },
    "911140117": {
        "nombre": "REMERA HOJAS",
        "precio": 1050
    },
    "911140118": {
        "nombre": "REMERA CAMUFLADA",
        "precio": 3390
    },
    "911140119": {
        "nombre": "REMERA DJ",
        "precio": 3390
    },
    "911140120": {
        "nombre": "MUSCULOSA PLAYA",
        "precio": 5500
    },
    "911140121": {
        "nombre": "MUSCULOSA HOJAS RAYAS",
        "precio": 5500
    },
    "911140130": {
        "nombre": "REMERA GUITARRA",
        "precio": 1590
    },
    "911140131": {
        "nombre": "REMERA LOGO ARCO IRIS",
        "precio": 4990
    },
    "911140137": {
        "nombre": "REMERA CIUDAD",
        "precio": 1390
    },
    "911140138": {
        "nombre": "REMERA HUELLA",
        "precio": 1410
    },
    "911140139": {
        "nombre": "REMERA AUTOS",
        "precio": 1490
    },
    "911140140": {
        "nombre": "REMERA COMBINADA CON BOLSILLO",
        "precio": 1370
    },
    "911140141": {
        "nombre": "REMERA MEDIO AMBIENTE",
        "precio": 1490
    },
    "911140142": {
        "nombre": "REMERA MANGA RANGLA SNOWBOARD",
        "precio": 1570
    },
    "911140143": {
        "nombre": "REMERA ROCK",
        "precio": 1390
    },
    "911140144": {
        "nombre": "VESTIDO MARIA VOLADOS ESTAMPADO",
        "precio": 4800
    },
    "911140145": {
        "nombre": "VESTIDO ISA MANGA CORTA",
        "precio": 18300
    },
    "911140146": {
        "nombre": "VESTIDO PAULA BLANCO",
        "precio": 5990
    },
    "911140147": {
        "nombre": "REMERA CORAZON",
        "precio": 5500
    },
    "911140132": {
        "nombre": "REMERA BATIK",
        "precio": 5500
    },
    "911140133": {
        "nombre": "REMERA GATITOS",
        "precio": 1390
    },
    "911140134": {
        "nombre": "REMERA PINGUINO",
        "precio": 4990
    },
    "911140148": {
        "nombre": "REMERA CAMARA DE FOTOS",
        "precio": 5500
    },
    "911140149": {
        "nombre": "REMERA FLOR VERTICAL",
        "precio": 5500
    },
    "911140150": {
        "nombre": "REMERA MARIPOSA",
        "precio": 5500
    },
    "911140151": {
        "nombre": "REMERA ZORRITO",
        "precio": 4990
    },
    "911140135": {
        "nombre": "REMERA MI ESPACIO",
        "precio": 1500
    },
    "911140136": {
        "nombre": "REMERA ASTRONAUTA",
        "precio": 1490
    },
    "911140152": {
        "nombre": "REMERA SONRIE",
        "precio": 5500
    },
    "911140153": {
        "nombre": "REMERA MONTAÑA",
        "precio": 2640
    },
    "911140154": {
        "nombre": "REMERA FUTBOL",
        "precio": 2640
    },
    "911140155": {
        "nombre": "REMERA MOTO",
        "precio": 2640
    },
    "911140156": {
        "nombre": "REMERA PATINETAS",
        "precio": 2640
    },
    "911140157": {
        "nombre": "REMERA ROCK STAR",
        "precio": 2640
    },
    "911140158": {
        "nombre": "REMERA MANGA RANGLAN COMBINADA",
        "precio": 16400
    },
    "U00173017": {
        "nombre": "VASO TERMICO AMERICANO INT. CEREAMICO 380cc",
        "precio": 35800
    },
    "U00173018": {
        "nombre": "VASO TERMICO CLYDE INT. CERAMICO 480cc",
        "precio": 44200
    },
    "U00173111": {
        "nombre": "SILLON DIRECTOR PLEGABLE MP066",
        "precio": 150100
    },
    "U00173112": {
        "nombre": "SILLON PLEGABLE MP75055",
        "precio": 140200
    },
    "U00173200": {
        "nombre": "PALAS SPF5815BK",
        "precio": 40300
    },
    "U00163001": {
        "nombre": "CARTELES DE CHAPA | GRUPO 1",
        "precio": 9500
    },
    "U00163002": {
        "nombre": "CARTELES DE CHAPA | GRUPO 2",
        "precio": 15000
    },
    "U00163003": {
        "nombre": "CARTELES DE CHAPA | GRUPO 3",
        "precio": 18000
    },
    "U00163004": {
        "nombre": "CARTELES DE CHAPA GRUPO IV 70x50 RESPALDO DE LA HISTORIA",
        "precio": 70000
    },
    "U00163005": {
        "nombre": "CARTELES DE CHAPA GRUPO V 40x50 RESPALDO DE LA HISTORIA",
        "precio": 53500
    },
    "U00163006": {
        "nombre": "CARTELES DE CHAPA | GRUPO 6",
        "precio": 48500
    },
    "U00163007": {
        "nombre": "CARTELES CHAPA GRUPO XII",
        "precio": 47000
    },
    "U00163008": {
        "nombre": "CARTELES CHAPA GRUPO VIII",
        "precio": 33500
    },
    "U00163009": {
        "nombre": "CARTEL DE CHAPA GRUPO IX",
        "precio": 83500
    },
    "U00163010": {
        "nombre": "CARTELES DE CHAPA GRUPO X",
        "precio": 70000
    },
    "U00163012": {
        "nombre": "ALMANAQUE PAMPERO",
        "precio": 43500
    },
    "U00163013": {
        "nombre": "STICKERS",
        "precio": 110000
    },
    "U00163014": {
        "nombre": "CARTEL FORMA PAMPERO",
        "precio": 60500
    },
    "U00163015": {
        "nombre": "CARTEL FORMA BANDERIN",
        "precio": 60500
    },
    "U45173168": {
        "nombre": "MATE TUPUNGATO",
        "precio": 27500
    },
    "U71173000": {
        "nombre": "PLATO DE MADERA RECTANGULAR",
        "precio": 15000
    },
    "U71173001": {
        "nombre": "TABLA DE MADERA",
        "precio": 37000
    },
    "U00173002": {
        "nombre": "FOGONERO",
        "precio": 0
    },
    "U45119000": {
        "nombre": "MATERA TILCARA",
        "precio": 25500
    },
    "U00173019": {
        "nombre": "COOLER PERSONAL 23Lts",
        "precio": 44500
    },
    "U00173022": {
        "nombre": "BINOCULARES 30X50 BPOR10",
        "precio": 141100
    },
    "U00173023": {
        "nombre": "BINOCULARES BPOR-10X50",
        "precio": 128200
    },
    "U00173024": {
        "nombre": "MONOCULAR MPMON 16X52",
        "precio": 39200
    },
    "U00173025": {
        "nombre": "BINOCULAR 10X25 BP-TR2",
        "precio": 44200
    },
    "U00173026": {
        "nombre": "VASO TERMICO ACERO INOX. BORDA500ml",
        "precio": 24300
    },
    "U00173027": {
        "nombre": "CORTAPLUMA DESMONTABLE PCOVERS02",
        "precio": 20600
    },
    "U00173028": {
        "nombre": "CORTAPLUMA MULTIUSO PTOOLS",
        "precio": 19300
    },
    "U00173029": {
        "nombre": "CORTAPLUMA PINZA  MULTIUSOS",
        "precio": 36900
    },
    "812543010": {
        "nombre": "CAPRI AMORE",
        "precio": 102600
    },
    "812543011": {
        "nombre": "BERMUDA COLIBRI",
        "precio": 88500
    },
    "812543009": {
        "nombre": "PANTALÓN BRENDA LINO",
        "precio": 102300
    },
    "812543013": {
        "nombre": "PANTALÓN CAMILA NATURAL VISCOSA",
        "precio": 109600
    },
    "813101002": {
        "nombre": "PARKA DEL SUR GABARDINA",
        "precio": 15900
    },
    "813101003": {
        "nombre": "CAMISACO SANTA ROSA M GABARDINA",
        "precio": 1150
    },
    "813101004": {
        "nombre": "CAMPERA ESMERALDA GABARDINA",
        "precio": 1490
    },
    "813101006": {
        "nombre": "CAMPERA DIAMANTE CLASICA",
        "precio": 1450
    },
    "813101008": {
        "nombre": "CAMPERA BÁSICA LAPACHITO (GABARDINA)",
        "precio": 6890
    },
    "813101009": {
        "nombre": "PARKA LAS PALMAS (GABARDINA)",
        "precio": 55000
    },
    "813101011": {
        "nombre": "CAMISACO SIERRA MORENA GABARDINA",
        "precio": 3160
    },
    "813101012": {
        "nombre": "CAMISA SANTA ROSA COMBINADA GABARDINA",
        "precio": 2620
    },
    "813101013": {
        "nombre": "PARKA RESISTENCIA GABARDINA",
        "precio": 115700
    },
    "813101014": {
        "nombre": "CHAQUETA CUELLO A LA BASE GAB.",
        "precio": 79990
    },
    "813101016": {
        "nombre": "CHAQUETA BÁSICA GABARDINA",
        "precio": 3110
    },
    "813101017": {
        "nombre": "PARKA DEL SUR VERANO",
        "precio": 27120
    },
    "813101018": {
        "nombre": "PARKA AMBAR",
        "precio": 28560
    },
    "813101019": {
        "nombre": "CHAQUETA URSULA",
        "precio": 56900
    },
    "813102000": {
        "nombre": "BLAZER CRUZADO MIA",
        "precio": 168600
    },
    "812543012": {
        "nombre": "SHORT MAR DE LAS PAMPAS",
        "precio": 84300
    },
    "813102002": {
        "nombre": "CAMISA SUREÑA",
        "precio": 110400
    },
    "813106081": {
        "nombre": "TRENCH ADELINA GAMUZÓN",
        "precio": 270000
    },
    "813106082": {
        "nombre": "TRENCH ADELINA NAPALIZADO",
        "precio": 270000
    },
    "813106083": {
        "nombre": "CAMPERA BRUNA",
        "precio": 230000
    },
    "813106084": {
        "nombre": "CAMISACO UMA ESPIGA",
        "precio": 180000
    },
    "813106089": {
        "nombre": "CHAQUETA REPUBLICA",
        "precio": 141300
    },
    "812106058": {
        "nombre": "PANTALÓN TRINIDAD FANTASIA",
        "precio": 13900
    },
    "812106059": {
        "nombre": "PANTALÓN TIRNIDAD",
        "precio": 22200
    },
    "812506033": {
        "nombre": "PANTALÓN BRENDA",
        "precio": 92900
    },
    "812506034": {
        "nombre": "PANTALÓN MARGARITA",
        "precio": 89700
    },
    "812122203": {
        "nombre": "PANTALÓN EMILIA",
        "precio": 76900
    },
    "813106085": {
        "nombre": "CAMISACO UMA",
        "precio": 180000
    },
    "813106086": {
        "nombre": "CAMPERA MISIONES MUJER",
        "precio": 230000
    },
    "813106088": {
        "nombre": "CAMISACO ALEJANDRINA",
        "precio": 160000
    },
    "812122204": {
        "nombre": "PANTALÓN ERNESTINA",
        "precio": 66800
    },
    "813106068": {
        "nombre": "CHAQUETA URSULA",
        "precio": 51060
    },
    "813106069": {
        "nombre": "PILOTIN MAR DEL PLATA",
        "precio": 79400
    },
    "813106070": {
        "nombre": "BLEAZER MAGNOLIA",
        "precio": 176500
    },
    "813106071": {
        "nombre": "TAPADO TAINA combinado cuero",
        "precio": 225000
    },
    "813106072": {
        "nombre": "TRENCH CON LAZO SOFIA",
        "precio": 163700
    },
    "813106073": {
        "nombre": "BLAZER MIA",
        "precio": 202400
    },
    "813106074": {
        "nombre": "CAMISACO MARCELINA",
        "precio": 89990
    },
    "813106075": {
        "nombre": "CHALECO AZALEA",
        "precio": 120000
    },
    "813106076": {
        "nombre": "CHAQUETA MAGDALENA CUPRO",
        "precio": 99200
    },
    "813106028": {
        "nombre": "CARDIGAN AMARÚ TWIL SCUBA",
        "precio": 80000
    },
    "813106029": {
        "nombre": "TAPADO CUELLO SOLAPA QUILLÉN COATING SUEDE// NEW",
        "precio": 7830
    },
    "813106030": {
        "nombre": "CHAQUETA CRUZADA WAMÁN COATING SUEDE// NEW",
        "precio": 8860
    },
    "813106031": {
        "nombre": "PARKA DEL SUR COATING SUEDE// NEW",
        "precio": 45450
    },
    "813106033": {
        "nombre": "CARDIGAN AMARÚ COATING",
        "precio": 23760
    },
    "813106034": {
        "nombre": "TREN MONTERO COATING",
        "precio": 23280
    },
    "813106035": {
        "nombre": "CHAQUETA CRUZADA WAMAN COATING",
        "precio": 24650
    },
    "813106036": {
        "nombre": "PARKA DEL SUR",
        "precio": 82300
    },
    "813106037": {
        "nombre": "CHAQUETA CUELLO A LA BASE",
        "precio": 21120
    },
    "813106038": {
        "nombre": "PARKA RESISTENCIA VERANO",
        "precio": 28800
    },
    "813106039": {
        "nombre": "ROMPEVIENTO RESISTENICA",
        "precio": 65800
    },
    "813106040": {
        "nombre": "CAMPERA INFLABLE ELISA",
        "precio": 23690
    },
    "813106041": {
        "nombre": "CAMPERA SARA MATELASEADA",
        "precio": 33810
    },
    "813106042": {
        "nombre": "BOMBER MIRIAM",
        "precio": 29160
    },
    "813106043": {
        "nombre": "CAMPERA MATELASEADA ALMENDRO",
        "precio": 31970
    },
    "813106044": {
        "nombre": "CARDIGAN AMARU",
        "precio": 31930
    },
    "813106045": {
        "nombre": "TRENCH MONTERO",
        "precio": 41050
    },
    "813106046": {
        "nombre": "TAPADO CRUZADO MIRANDA",
        "precio": 21120
    },
    "813106047": {
        "nombre": "TRENCH CON LAZO OLIVIA",
        "precio": 24650
    },
    "813106048": {
        "nombre": "CHAQUETA MAGDALENA",
        "precio": 48000
    },
    "813106049": {
        "nombre": "CAMISACO MARCELINA",
        "precio": 42600
    },
    "813106050": {
        "nombre": "TRENCH ROMINA",
        "precio": 47100
    },
    "813106051": {
        "nombre": "CHALECO TOMILLO",
        "precio": 43660
    },
    "813106052": {
        "nombre": "TAPADO ERMELINDA",
        "precio": 51750
    },
    "813106053": {
        "nombre": "TAPADO VIOLETA",
        "precio": 88550
    },
    "813106054": {
        "nombre": "CAMISACO MARGARITA",
        "precio": 45540
    },
    "813106055": {
        "nombre": "TRENCH MAITENA",
        "precio": 43700
    },
    "813106056": {
        "nombre": "SACON MURIEL",
        "precio": 58310
    },
    "813106057": {
        "nombre": "PARKA OMARA",
        "precio": 83500
    },
    "813106058": {
        "nombre": "PILOTIN MAR DEL PLATA",
        "precio": 79400
    },
    "813106059": {
        "nombre": "TRENCH CON LAZO NOELIA",
        "precio": 50950
    },
    "813106060": {
        "nombre": "TRENCH CON LAZO NOELIA",
        "precio": 59110
    },
    "813106061": {
        "nombre": "BLAZER MAGNOLIA",
        "precio": 208500
    },
    "813106062": {
        "nombre": "CHALECO INFLABLE LUNA",
        "precio": 26220
    },
    "813106063": {
        "nombre": "CAMISACO MARGARITA",
        "precio": 117900
    },
    "813106064": {
        "nombre": "CAPA AZALEA",
        "precio": 37150
    },
    "812160000": {
        "nombre": "PANTALÓN JULIA ESPIGA",
        "precio": 135000
    },
    "812134000": {
        "nombre": "PANTALÓN MUNA",
        "precio": 350000
    },
    "812525010": {
        "nombre": "PANTALÓN MARTINA",
        "precio": 81900
    },
    "812525011": {
        "nombre": "PANTALÓN GUADALUPE",
        "precio": 90900
    },
    "812525012": {
        "nombre": "PANTALÓN BRENDA",
        "precio": 82500
    },
    "812525013": {
        "nombre": "PANTALÓN EVELYN",
        "precio": 140000
    },
    "812521000": {
        "nombre": "PANTALÓN GRECIA",
        "precio": 103000
    },
    "812521001": {
        "nombre": "BERMUDA GRECIA",
        "precio": 69000
    },
    "812521002": {
        "nombre": "PANTALÓN MARIA ELISA",
        "precio": 86300
    },
    "812521003": {
        "nombre": "VESTIDO MORA",
        "precio": 133400
    },
    "811506008": {
        "nombre": "VESTIDO CAMISERO JUJUY",
        "precio": 81200
    },
    "811520137": {
        "nombre": "BLUSA MALENA",
        "precio": 77200
    },
    "811521008": {
        "nombre": "CHALECO GRECIA",
        "precio": 118000
    },
    "811517001": {
        "nombre": "VESTIDO JEANERO LUISA",
        "precio": 68100
    },
    "811536000": {
        "nombre": "MONO FELICIANA",
        "precio": 119900
    },
    "811525012": {
        "nombre": "CAMISA INDIANA",
        "precio": 70700
    },
    "811525013": {
        "nombre": "MONO FELICIANA",
        "precio": 111800
    },
    "811536003": {
        "nombre": "REMERA AMALIA ESCOTE EN V",
        "precio": 68000
    },
    "811528001": {
        "nombre": "BLUSA ROBALBA",
        "precio": 53990
    },
    "811543003": {
        "nombre": "BERMUDA INGRID",
        "precio": 29990
    },
    "811543004": {
        "nombre": "BERMUDA INGRID",
        "precio": 29990
    },
    "811543005": {
        "nombre": "BLUSA AMELIA LINO LISO",
        "precio": 13680
    },
    "811543006": {
        "nombre": "BLUSA AMELIA LINO RAYADO",
        "precio": 38900
    },
    "811543007": {
        "nombre": "CAMISACO HILDA LINO",
        "precio": 41650
    },
    "811543008": {
        "nombre": "CAMISACO HILDA",
        "precio": 41650
    },
    "811543009": {
        "nombre": "MUSCULOSA LAUREANA",
        "precio": 25300
    },
    "811543010": {
        "nombre": "MUSCULOSA SONIA LINO",
        "precio": 35200
    },
    "811543011": {
        "nombre": "MUSCULOSA SONIA",
        "precio": 33700
    },
    "811543012": {
        "nombre": "VESTIDO BRUNILDA",
        "precio": 36900
    },
    "811543013": {
        "nombre": "VESTIDO AINA",
        "precio": 40900
    },
    "811543014": {
        "nombre": "VESTIDO AIRA LINO RAYADO",
        "precio": 40900
    },
    "811543015": {
        "nombre": "VESTIDO CAMISERO PERLA LINO",
        "precio": 30600
    },
    "811543016": {
        "nombre": "VESTIDO CAMISERO PERLA",
        "precio": 59990
    },
    "811543018": {
        "nombre": "VESTIDO CAMISERO URSULA LINO RAYADO",
        "precio": 25990
    },
    "811543019": {
        "nombre": "VESTIDO IRENE",
        "precio": 41990
    },
    "811543020": {
        "nombre": "VESTIDO KAIRA",
        "precio": 18960
    },
    "811543021": {
        "nombre": "VESTIDO KAIRA LINO RAYADO",
        "precio": 19100
    },
    "811543022": {
        "nombre": "BLUSA BAHIA LINO",
        "precio": 72600
    },
    "811540005": {
        "nombre": "SACO CORTO CRUZADO ESMERALDA",
        "precio": 151500
    },
    "811543017": {
        "nombre": "VESTIDO CAMISERO URSULA",
        "precio": 70000
    },
    "811543023": {
        "nombre": "BLUSA SILVESTRE",
        "precio": 84300
    },
    "811543024": {
        "nombre": "BLUSA ANGELADA LINO",
        "precio": 81700
    },
    "421134136": {
        "nombre": "ZAPATO INDEPENDENCIA",
        "precio": 156000
    },
    "421134137": {
        "nombre": "BOTINETA CHIMBAS",
        "precio": 147200
    },
    "421134138": {
        "nombre": "ZAPATILLA BERCEO COMBINADA",
        "precio": 134100
    },
    "421134140": {
        "nombre": "MOCASIN ROMERO",
        "precio": 140500
    },
    "421134141": {
        "nombre": "ZAPATILLA MATHEU",
        "precio": 164200
    },
    "421134153": {
        "nombre": "MOCASIN CARDENAL",
        "precio": 109500
    },
    "421134172": {
        "nombre": "BOTA RUCANELO",
        "precio": 223800
    },
    "421134170": {
        "nombre": "MOCASIN RIVADAVIA",
        "precio": 110900
    },
    "421134163": {
        "nombre": "MOCASIN BRIDGE",
        "precio": 123500
    },
    "421134164": {
        "nombre": "ZAPATILLA REALICO",
        "precio": 135700
    },
    "921134000": {
        "nombre": "MOCASIN ESCOLAR",
        "precio": 93000
    },
    "421134145": {
        "nombre": "Mocasin Jacinto clasico",
        "precio": 114500
    },
    "421134146": {
        "nombre": "Zapatilla Geranio",
        "precio": 105100
    },
    "421134147": {
        "nombre": "Nautico Crisanto",
        "precio": 109500
    },
    "421134148": {
        "nombre": "SANDALIA FRANCISCANA",
        "precio": 101900
    },
    "421134150": {
        "nombre": "Zapatilla Pacheco",
        "precio": 134100
    },
    "921134001": {
        "nombre": "NAUTICO ESCOLAR",
        "precio": 92000
    },
    "921134002": {
        "nombre": "GUILLERMINA ESCOLAR",
        "precio": 88500
    },
    "821134104": {
        "nombre": "BOTINETA PLAZA",
        "precio": 115900
    },
    "821134105": {
        "nombre": "BOTIENTA TORTUGAS",
        "precio": 106100
    },
    "821134108": {
        "nombre": "MOCASIN MANZANARES",
        "precio": 88800
    },
    "821134015": {
        "nombre": "MOCASIN SALINAS",
        "precio": 125500
    },
    "821134016": {
        "nombre": "ZAPATILLA PAMPA",
        "precio": 130400
    },
    "821134017": {
        "nombre": "NAUTICO CERRO",
        "precio": 98700
    },
    "821134110": {
        "nombre": "ZUECO ROSAS",
        "precio": 100000
    },
    "821134111": {
        "nombre": "Balerina azucena",
        "precio": 92700
    },
    "821134112": {
        "nombre": "Zapatilla Pensamiento",
        "precio": 90200
    },
    "821134113": {
        "nombre": "SANDALIA LIRIO",
        "precio": 61700
    },
    "821134114": {
        "nombre": "ZAPATILLA AZALEA",
        "precio": 21000
    },
    "821134115": {
        "nombre": "Sandalia Dalia",
        "precio": 62100
    },
    "821134116": {
        "nombre": "OJOTA PLAYA",
        "precio": 89900
    },
    "821134117": {
        "nombre": "sandalia La maruja",
        "precio": 91100
    },
    "821134118": {
        "nombre": "MOCASIN SALINAS GAMUZON",
        "precio": 85000
    },
    "821134119": {
        "nombre": "ZAPATILLA PARQUE",
        "precio": 124500
    },
    "821134120": {
        "nombre": "MOCASIN IRLANDA",
        "precio": 98000
    },
    "821134121": {
        "nombre": "BOTINETA ACONQUIJA",
        "precio": 123000
    },
    "821134122": {
        "nombre": "BORCEGO ACOSTA",
        "precio": 146900
    },
    "821134123": {
        "nombre": "BOTA CAMINITO",
        "precio": 153700
    },
    "821134124": {
        "nombre": "BOTA ALAMEDA",
        "precio": 241700
    },
    "821134125": {
        "nombre": "MOCASIN AGRELO",
        "precio": 93800
    },
    "821134167": {
        "nombre": "ZUECO PAYSANDU",
        "precio": 88600
    },
    "911118013": {
        "nombre": "BOMBER ARCO IRIS UNISEX",
        "precio": 1990
    },
    "911118014": {
        "nombre": "BUZO VALEN",
        "precio": 2100
    },
    "911118015": {
        "nombre": "BUZO CON CAPUCHA CANGURO",
        "precio": 8210
    },
    "911118016": {
        "nombre": "CANGURO FELIX",
        "precio": 38200
    },
    "911118017": {
        "nombre": "BUZO IDEAS",
        "precio": 2100
    },
    "911118018": {
        "nombre": "BUZO YOGA",
        "precio": 2100
    },
    "911118019": {
        "nombre": "BUZO OSO BASICO",
        "precio": 1220
    },
    "911118020": {
        "nombre": "BUZO PUA CON CAPUCHA",
        "precio": 1600
    },
    "911118021": {
        "nombre": "BUZO CON CAPUCHA",
        "precio": 3220
    },
    "911118022": {
        "nombre": "BUZO BASICO FLORES",
        "precio": 2580
    },
    "911118023": {
        "nombre": "BUZO  PAZ CON BORDADOR",
        "precio": 2360
    },
    "911118024": {
        "nombre": "BUZO CON CAPUCHA COMBINADO",
        "precio": 2760
    },
    "911118025": {
        "nombre": "BUZO BASICO FAUSTINA",
        "precio": 22000
    },
    "912139030": {
        "nombre": "PANTALÓN JOGGING CON PUÑO",
        "precio": 35900
    },
    "911118002": {
        "nombre": "BUZO FER FRISA",
        "precio": 35000
    },
    "911118004": {
        "nombre": "CANGURO FER  FRISA",
        "precio": 44500
    },
    "U00173101": {
        "nombre": "BANQUITO PLEGABLE MPS6010",
        "precio": 29600
    },
    "U45119001": {
        "nombre": "SET YERBERO/AZUCARERO",
        "precio": 14000
    },
    "U45119002": {
        "nombre": "PORTAMATE PARA AUTO",
        "precio": 9000
    },
    "U45173123": {
        "nombre": "PLATO MADERA",
        "precio": 2940
    },
    "U45173124": {
        "nombre": "JUEGO DE MESA",
        "precio": 56500
    },
    "U45173125": {
        "nombre": "BOMBILLA CHICA",
        "precio": 8000
    },
    "U45173126": {
        "nombre": "BOMBILLA GRANDE",
        "precio": 10500
    },
    "U45173004": {
        "nombre": "CUCHILLO CIERVO COMBINADO 20 CM",
        "precio": 69000
    },
    "U45173005": {
        "nombre": "CUCHILLO CIERVO COMBINADO 26 CM",
        "precio": 16330
    },
    "U45173006": {
        "nombre": "JUEGO PARRILLERO 18 CM",
        "precio": 89500
    },
    "U45173003": {
        "nombre": "CUCHILLO CIERVO COMBINADO 14 CM",
        "precio": 48500
    },
    "U45173007": {
        "nombre": "PALA Y ATIZADOR",
        "precio": 25000
    },
    "U45173009": {
        "nombre": "PLATO MADERA REDONDO",
        "precio": 12500
    },
    "U45173011": {
        "nombre": "MATE LANIN",
        "precio": 10500
    },
    "U45173012": {
        "nombre": "MATE ARACAR",
        "precio": 12500
    },
    "U45173013": {
        "nombre": "MATE COPAHUE",
        "precio": 6600
    },
    "U45173001": {
        "nombre": "CUCHILLO BRANGUS COMBINADO 20",
        "precio": 50500
    },
    "U45173002": {
        "nombre": "CUCHILLO BRANGUS COMBINADO 26",
        "precio": 81500
    },
    "U45134008": {
        "nombre": "MATE CATEDRAL",
        "precio": 37000
    },
    "U45173010": {
        "nombre": "CUCHILLO BRANGUS COMBINADO 14 CM",
        "precio": 35500
    },
    "U45134002": {
        "nombre": "MATE DOMUYO",
        "precio": 23000
    },
    "U45134003": {
        "nombre": "MATE ACONCAGUA",
        "precio": 46000
    },
    "311128002": {
        "nombre": "REMERA SALADAS",
        "precio": 32500
    },
    "313106202": {
        "nombre": "CAMPERA PACÚ",
        "precio": 70000
    },
    "U11157000": {
        "nombre": "CAMISA CAMPO RIP-STOP",
        "precio": 68000
    },
    "911106012": {
        "nombre": "REMERA ROQUE NIÑO M/L (SUBLIMADA NIÑO)",
        "precio": 33000
    },
    "945173003": {
        "nombre": "CHALECO NIÑO",
        "precio": 13110
    },
    "413101031": {
        "nombre": "CAMPERA RUSTICA",
        "precio": 101000
    },
    "711106018": {
        "nombre": "CAMISA PENKEN",
        "precio": 87000
    },
    "712106010": {
        "nombre": "CALZA SANTA ROSA",
        "precio": 42500
    },
    "711106015": {
        "nombre": "REMERA CONCEPCION M/L(SUBLIMADA MUJER)",
        "precio": 37000
    },
    "711106016": {
        "nombre": "REMERA TABAY (CAPUCHA CUELLO REDONDO)",
        "precio": 33000
    },
    "311106020": {
        "nombre": "REMERA SUBLIMADA CIERVO",
        "precio": 13440
    },
    "311106021": {
        "nombre": "BUZO RIOS CANGURO",
        "precio": 73500
    },
    "311106016": {
        "nombre": "REMERA YAPEYU M/L (SUBLIMADA HOMBRE)",
        "precio": 35500
    },
    "311106017": {
        "nombre": "REMERA SALADAS(SIN CAPUCHA MICROFIBRA)",
        "precio": 32700
    },
    "311106109": {
        "nombre": "CAMISA HUI HUI",
        "precio": 87000
    },
    "312106020": {
        "nombre": "CALZA LORETO",
        "precio": 42500
    },
    "312106021": {
        "nombre": "PANTALÓN MOCORETA CARGO DESMONTABLE",
        "precio": 89500
    },
    "312157000": {
        "nombre": "PANTALÓN HUEMUL",
        "precio": 72500
    },
    "313106016": {
        "nombre": "CAMPERA EMPEDRADO (SUBLIMADA SOFSHELL)",
        "precio": 217500
    },
    "313106018": {
        "nombre": "CHALECO BURUCUYA (SUBLIMADO SOFSHELL)",
        "precio": 115000
    },
    "313106017": {
        "nombre": "CAMPERA SAUCE (SUBLIMADO FRIZA SOFSHELL)",
        "precio": 118500
    },
    "313106019": {
        "nombre": "CHALECO DORADO",
        "precio": 115000
    },
    "411107000": {
        "nombre": "ROMPEVIENTO CALEU CALEU",
        "precio": 54000
    },
    "342106000": {
        "nombre": "BUF",
        "precio": 69500
    },
    "SIN_COD_1452": {
        "nombre": "844134011",
        "precio": 20500
    },
    "3": {
        "nombre": "varios",
        "precio": 27300
    },
    "BLUSAS": {
        "nombre": "BLUSAS",
        "precio": 22000
    },
    "CAMISA": {
        "nombre": "HOMBREML CAMISA HOMBRE ML",
        "precio": 29000
    },
    "CHOMBAS": {
        "nombre": "CHOMBAS",
        "precio": 25000
    },
    "MONOS": {
        "nombre": "MONOS DAMA",
        "precio": 26000
    },
    "PANTALON": {
        "nombre": "DAMA PANTALON DAMA OFERTA",
        "precio": 28000
    },
    "REMERA": {
        "nombre": "HOMBRE REMERA HOMBRE",
        "precio": 15000
    },
    "SHORT": {
        "nombre": "VESTIR SHORT DAMA VESTIR",
        "precio": 25000
    },
    "VESTIDOS": {
        "nombre": "VESTIDOS",
        "precio": 28000
    },
<<<<<<< HEAD
    "SIN_COD_1467": {
        "nombre": "811522250 ",
        "precio": 84000
    },
    "1279": {
        "nombre": "zapatilla de seguridad puntera PVC",
        "precio": 122000
=======
    "SIN_COD_19": {
        "nombre": "811522250 ",
        "precio": 84000
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "713106201": {
        "nombre": "TAPADO TRAFUL",
        "precio": 148500
    },
    "2789": {
        "nombre": "Botin de seguridad puntera PVC",
        "precio": 128000
    },
    "561521003": {
        "nombre": "CHAQUETA ENTALLADA MUJER CON VIVOS Y CIERRE ML",
        "precio": 62500
    },
<<<<<<< HEAD
    "SIN_COD_1475": {
=======
    "SIN_COD_23": {
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
        "nombre": "645122004 ",
        "precio": 38000
    },
    "777": {
        "nombre": "servicio bordado",
        "precio": 1900
    },
<<<<<<< HEAD
    "711530002": {
        "nombre": "CAMISA MILA MC PAPER TOUCH",
        "precio": 62000
    },
    "U11106009": {
        "nombre": "REMERA CARRERA MANGA LARGA",
        "precio": 57500
    },
    "U12106003": {
        "nombre": "PANTALÓN AIMAR",
        "precio": 87000
    },
    "412106109": {
        "nombre": "SHORT DE BAÑO",
        "precio": 61000
    },
    "853511001": {
        "nombre": "ENTERO RUBI",
        "precio": 80500
    },
    "853511002": {
        "nombre": "ENTERO CALIZA",
        "precio": 89500
    },
    "853511003": {
        "nombre": "BIKINI SIENA",
        "precio": 75500
    },
    "853511004": {
        "nombre": "BIKINI SIENA TIRO ALTO",
        "precio": 75500
    },
    "853511005": {
        "nombre": "BIKINI AMBAR LESS",
        "precio": 84000
    },
    "853511006": {
        "nombre": "BIKINI AMBAR VEDETINA",
        "precio": 84000
    },
    "911511027": {
        "nombre": "ENTERO MELINA",
        "precio": 45000
    },
    "911511028": {
        "nombre": "ENTERO DELFINA",
        "precio": 45000
    },
    "911511029": {
        "nombre": "ENTERO MARGARITA",
        "precio": 45000
    },
    "911511030": {
        "nombre": "ENTERO CAMELIA",
        "precio": 45000
    },
    "911511031": {
        "nombre": "2 PIEZAS CAMELIA",
        "precio": 45000
    },
    "911511032": {
        "nombre": "TANKINI FLORENCIA",
        "precio": 45000
    },
    "912511003": {
        "nombre": "BOMBACHA SELENE",
        "precio": 27500
    },
    "912511004": {
        "nombre": "TRAJE DE BAÑO NIÑO",
        "precio": 47000
    },
    "311106111": {
        "nombre": "CHALECO CURRUHUÉ",
        "precio": 112000
    },
    "313142000": {
        "nombre": "ROMPEVIENTO COMODORO",
        "precio": 90500
    },
    "412106110": {
        "nombre": "SHORT SURF",
        "precio": 57500
    },
    "711106024": {
        "nombre": "VESTIDO IGUAZU",
        "precio": 145500
    },
    "853511007": {
        "nombre": "ENTERO CALIZA LISO",
        "precio": 78000
    },
    "911511033": {
        "nombre": "2 PIEZAS DELFINA",
        "precio": 45000
    },
    "912106060": {
        "nombre": "TRAJE DE BAÑO RAYADO",
        "precio": 49500
    },
    "412106111": {
        "nombre": "SHORT DE BAÑO ADULTO RAYADO",
        "precio": 68000
    },
    "712106017": {
        "nombre": "POLLERA IGUAZU",
        "precio": 97000
    },
    "712106018": {
        "nombre": "SHORT IGUAZU",
        "precio": 72000
    },
    "811106196": {
        "nombre": "ENTERO TRIANGULO",
        "precio": 27390
    },
    "811106198": {
        "nombre": "2 PIEZAS TRIANGULO",
        "precio": 24750
    },
    "811106200": {
        "nombre": "BIKINI NUDO",
        "precio": 24156
    },
    "711106013": {
        "nombre": "CAMISA EVA SUPLEX MINI RIPSTOP",
        "precio": 85500
    },
    "711106014": {
        "nombre": "CAMISA MERCEDES SPANDEX",
        "precio": 70500
    },
    "711106020": {
        "nombre": "CAMISA MILA",
        "precio": 77000
    },
    "711106021": {
        "nombre": "CAMPERA FLORIDA",
        "precio": 58000
    },
    "711106022": {
        "nombre": "CAMISA MILA PAPER TOUCH",
        "precio": 68000
    },
    "711106023": {
        "nombre": "CAMISA MILA MC SECADO RÁPIDO",
        "precio": 73500
    },
    "711108001": {
        "nombre": "CHALECO UNION",
        "precio": 54500
    },
    "711108002": {
        "nombre": "BUZO FLORIDA",
        "precio": 53500
=======
    "ZZ": {
        "nombre": "mercaderia",
        "precio": 31300
    },
    "713211142": {
        "nombre": "CAMPERA CHOLILA M.SOFTSHELL",
        "precio": 105500
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "711141000": {
        "nombre": "BUZO LA ESTANCIA COMBINADO MUJER",
        "precio": 54500
    },
    "711141001": {
        "nombre": "BUZO FLORIDA LIVIANO",
        "precio": 53500
    },
    "711141002": {
        "nombre": "CHALECO UNION LIVIANO",
        "precio": 54500
    },
<<<<<<< HEAD
    "711106017": {
        "nombre": "REMERA CARRERA",
        "precio": 18810
    },
    "711511000": {
        "nombre": "TOP DEPORTIVO NOA",
        "precio": 47500
    },
    "711517000": {
        "nombre": "MUSCULOSA DEPORTIVA EMMA",
        "precio": 32000
    },
=======
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "712106008": {
        "nombre": "BABUCHA ROSAS",
        "precio": 110500
    },
    "712106009": {
        "nombre": "SHORT ROJAS  MUJER",
        "precio": 72000
    },
    "712106012": {
        "nombre": "SHORT CATAMARCA",
        "precio": 30800
    },
    "712106013": {
        "nombre": "BABUCHA RUCA",
        "precio": 110500
    },
    "712106015": {
        "nombre": "CALZA DEPORTIVA GRETA LARGA",
        "precio": 79000
    },
    "713211142": {
        "nombre": "CAMPERA CHOLILA M.SOFTSHELL",
        "precio": 105500
    },
    "712511001": {
        "nombre": "CALZA DEPORTIVA GRETA",
        "precio": 68500
    },
    "713106009": {
        "nombre": "CAMPERA NOGAL MUJER",
        "precio": 121000
<<<<<<< HEAD
    },
    "713106201": {
        "nombre": "TAPADO TRAFUL",
        "precio": 148500
    },
=======
    },
    "711106017": {
        "nombre": "REMERA CARRERA",
        "precio": 18810
    },
    "711106013": {
        "nombre": "CAMISA EVA SUPLEX MINI RIPSTOP",
        "precio": 85500
    },
    "711106014": {
        "nombre": "CAMISA MERCEDES SPANDEX",
        "precio": 70500
    },
    "711106020": {
        "nombre": "CAMISA MILA",
        "precio": 77000
    },
    "711106021": {
        "nombre": "CAMPERA FLORIDA",
        "precio": 58000
    },
    "711106022": {
        "nombre": "CAMISA MILA PAPER TOUCH",
        "precio": 68000
    },
    "711106023": {
        "nombre": "CAMISA MILA MC SECADO RÁPIDO",
        "precio": 73500
    },
    "711108001": {
        "nombre": "CHALECO UNION",
        "precio": 54500
    },
    "711108002": {
        "nombre": "BUZO FLORIDA",
        "precio": 53500
    },
    "811106196": {
        "nombre": "ENTERO TRIANGULO",
        "precio": 27390
    },
    "811106198": {
        "nombre": "2 PIEZAS TRIANGULO",
        "precio": 24750
    },
    "811106200": {
        "nombre": "BIKINI NUDO",
        "precio": 24156
    },
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "811106253": {
        "nombre": "TRAJE DE BAÑO CON ARGOLLA",
        "precio": 26840
    },
    "811106254": {
        "nombre": "TRIKINI MUJER",
        "precio": 30789
    },
    "811106255": {
        "nombre": "BIKINI ALTA CON ARGOLLA",
        "precio": 24156
    },
    "811106258": {
        "nombre": "2PIEZAS TRIANGULO LESS",
        "precio": 24750
    },
    "811106259": {
        "nombre": "BIJINI NUDO LESS",
        "precio": 24156
    },
    "412106003": {
        "nombre": "SHORT BAÑO ADULTO",
        "precio": 40500
    },
    "412106004": {
        "nombre": "SHORT BAÑO ESTAMPADO",
        "precio": 42100
    },
    "412128001": {
        "nombre": "SHORT DE BAÑO ADULTO CUADRILLE",
        "precio": 8520
    },
    "412128002": {
        "nombre": "SHORT DE BAÑO ADULTO HOJAS",
        "precio": 770
    },
    "412128003": {
        "nombre": "SHORT DE BAÑO ADULTO",
        "precio": 42100
    },
    "311106018": {
        "nombre": "CAMISA PUAN TECNICA M/C C/ BOLSILLO",
        "precio": 77000
    },
<<<<<<< HEAD
    "311106110": {
        "nombre": "REMERA CARRERA",
        "precio": 42000
    },
    "311106015": {
        "nombre": "CAMISA  PUAN TECNICA M/LARGA 2 BOLSILLOS",
        "precio": 80500
=======
    "311106107": {
        "nombre": "CAMISA PUAN PAPER M/C",
        "precio": 69000
    },
    "311106108": {
        "nombre": "CAMISA PUAN PAPER M/L",
        "precio": 72500
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "311108005": {
        "nombre": "CAMPERA CATALPA H MICROPOLAR",
        "precio": 65000
    },
    "311108009": {
        "nombre": "CHALECO CATALPA",
        "precio": 57000
    },
    "311108010": {
        "nombre": "BUZO CATALPA PESADO",
        "precio": 34320
    },
<<<<<<< HEAD
    "311106107": {
        "nombre": "CAMISA PUAN PAPER M/C",
        "precio": 69000
=======
    "311106110": {
        "nombre": "REMERA CARRERA",
        "precio": 42000
    },
    "311106015": {
        "nombre": "CAMISA  PUAN TECNICA M/LARGA 2 BOLSILLOS",
        "precio": 80500
    },
    "312106023": {
        "nombre": "PANTALÓN CARGO DESMONTABLE SOFSHELL",
        "precio": 89700
    },
    "312106024": {
        "nombre": "PANTALÓN EPECUÉN",
        "precio": 112500
    },
    "312106501": {
        "nombre": "SHORT CATAMARCA",
        "precio": 57500
    },
    "312106017": {
        "nombre": "BABUCHA TAPALQUE",
        "precio": 112500
    },
    "312106019": {
        "nombre": "BERMUDA CARGO SAAVEDRA",
        "precio": 78000
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "311141000": {
        "nombre": "BUZO LA ESTANCIA COMBINADO HOMBRE",
        "precio": 54500
    },
    "311141001": {
        "nombre": "CAMPERA CATALPA LIVIANA",
        "precio": 65000
    },
    "311141002": {
        "nombre": "BUZO CATALPA LIVIANO",
        "precio": 59500
    },
    "311106108": {
        "nombre": "CAMISA PUAN PAPER M/L",
        "precio": 72500
    },
    "311141003": {
        "nombre": "CHALECO CATALPA LIVIANO",
        "precio": 57000
    },
<<<<<<< HEAD
    "312106017": {
        "nombre": "BABUCHA TAPALQUE",
        "precio": 112500
    },
    "312106019": {
        "nombre": "BERMUDA CARGO SAAVEDRA",
        "precio": 78000
    },
    "312106023": {
        "nombre": "PANTALÓN CARGO DESMONTABLE SOFSHELL",
        "precio": 89700
    },
    "312106024": {
        "nombre": "PANTALÓN EPECUÉN",
        "precio": 112500
    },
    "312106501": {
        "nombre": "SHORT CATAMARCA",
        "precio": 57500
=======
    "311108003": {
        "nombre": "BUZO CATALPA POLAR H.",
        "precio": 59500
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "313106005": {
        "nombre": "CAMPERA NOGAL SOFTSHELL H.",
        "precio": 129000
    },
    "313211142": {
        "nombre": "CAMPERA CURRUHUE H.SOFTSHELL",
        "precio": 126000
    },
    "011106008": {
        "nombre": "ENTERO BB 2 VOLADOS",
        "precio": 14520
    },
    "011106009": {
        "nombre": "ENTERO BB CRUZADO",
        "precio": 14520
    },
    "011106010": {
        "nombre": "ENTERO BB ESPALDA DESCUBIERTA",
        "precio": 18480
    },
    "011511001": {
        "nombre": "TRAJE DE BAÑO ENTERO LOLI BB",
        "precio": 5620
    },
    "011511002": {
        "nombre": "TRAJE DE BAÑO BB PALI C/ VOLADOS EN COLA",
        "precio": 5620
    },
    "011511005": {
        "nombre": "REMERA CRIS SURF BB",
        "precio": 1440
    },
    "011511007": {
        "nombre": "TRAJE DE BAÑO BB PALI C/ VOLADOS EN COLA",
        "precio": 5620
    },
    "011511008": {
        "nombre": "TRAJE DE BAÑO ENTERO CLASICO CON VOLADOS",
        "precio": 5620
    },
    "011511009": {
        "nombre": "REMERA CRIS SURF ML BB/A COMBINADA C/ESTAMPA",
        "precio": 1560
    },
    "011511010": {
        "nombre": "ENTERO MINERVA BB",
        "precio": 26700
    },
    "011511011": {
        "nombre": "ENTERO NUBE BB",
        "precio": 26700
    },
    "011511012": {
        "nombre": "ENTERO NALA BB",
        "precio": 35000
    },
    "012106003": {
        "nombre": "BOMBI PACK X 4",
        "precio": 20933
    },
    "012106006": {
        "nombre": "SHORT LYCRA",
        "precio": 11660
    },
    "012128003": {
        "nombre": "SHORT MICROFIBRA BB",
        "precio": 1160
    },
    "012511009": {
        "nombre": "BOMBI CON VOLADOS EN COLA",
        "precio": 960
    },
    "012511010": {
        "nombre": "SHORT LYCRA BB LISO",
        "precio": 1180
    },
    "012511011": {
        "nombre": "SHORT LYCRA BB ESTAMPADO",
        "precio": 2180
    },
    "811511003": {
        "nombre": "TRAJE DE BAÑO ENTERTO TRIANGULO",
        "precio": 2860
    },
    "811511004": {
        "nombre": "TRAJE DE BAÑO 2 PIEZAS TRIANGULO",
        "precio": 2120
    },
    "811511005": {
        "nombre": "TRAJE DE BAÑO ENTERO CLASICO",
        "precio": 2720
    },
    "811511006": {
        "nombre": "TRAJE DE BAÑO 2 PIEZAS CLASICO",
        "precio": 1920
    },
    "811511008": {
        "nombre": "ENTERO AURORA",
        "precio": 48400
    },
    "811511009": {
        "nombre": "ENTERO FRIDA",
        "precio": 51400
    },
    "811511010": {
        "nombre": "ENTERO INDIA",
        "precio": 50400
    },
    "811511011": {
        "nombre": "DOS PIEZAS CIELO ALTA",
        "precio": 48400
    },
    "811511012": {
        "nombre": "DOS PIEZAS LUNA",
        "precio": 46300
    },
    "811511013": {
        "nombre": "DOS PIEZAS LUNA LESS",
        "precio": 46300
    },
    "811511014": {
        "nombre": "DOS PIEZAS CIELO",
        "precio": 45900
    },
    "911106018": {
        "nombre": "ENTERO DEL MANGA LARGA",
        "precio": 20600
    },
    "911106021": {
        "nombre": "ENTERO TIRAS AJUSTABLES",
        "precio": 4890
    },
    "911106023": {
        "nombre": "TANKINI",
        "precio": 19700
    },
    "911106026": {
        "nombre": "REMERA CRIS SURF NENE",
        "precio": 45000
    },
    "911106029": {
        "nombre": "REMERA ML BB",
        "precio": 28300
    },
    "911106030": {
        "nombre": "SHORT BAÑO MICRO",
        "precio": 31800
    },
    "911106038": {
        "nombre": "ENTERO 2 VOLADOS",
        "precio": 20600
    },
    "911106039": {
        "nombre": "ENTERO COMPETICION",
        "precio": 19700
    },
    "911106040": {
        "nombre": "ENTERO ML CRUZADO",
        "precio": 25700
    },
    "911106041": {
        "nombre": "2 PIEZAS CLASICO",
        "precio": 19700
    },
    "911106042": {
        "nombre": "ENTERO ESPALDA DESCUBIERTA",
        "precio": 19470
    },
    "911511002": {
        "nombre": "TRIKINI ALEXIA FANTASIA",
        "precio": 5990
    },
    "911511003": {
        "nombre": "TRAJE DE BAÑO ENTERO FLOR",
        "precio": 1680
    },
    "911511006": {
        "nombre": "TRAJE DE BAÑO ENTERO SIMIL COMPETICIÓN",
        "precio": 790
    },
    "911511007": {
        "nombre": "REMERA CRIS SURF NENE/A",
        "precio": 5990
    },
    "911511008": {
        "nombre": "TRIKINI ALEXIA",
        "precio": 14850
    },
    "911511009": {
        "nombre": "TRAJE DE BAÑO 2 PIEZAS",
        "precio": 4680
    },
    "911511010": {
        "nombre": "TRAJE DE BAÑO ENTERO SIMIL COMPETICIÓN",
        "precio": 5990
    },
    "911511011": {
        "nombre": "REMERA CRIS SURF ML NENE/A COMBINADA C/ESTAMPA",
        "precio": 6990
    },
    "911106027": {
        "nombre": "REMERA CRIS SURF BB",
        "precio": 27300
    },
    "911106028": {
        "nombre": "REMERA ML",
        "precio": 45000
    },
<<<<<<< HEAD
=======
    "911106029": {
        "nombre": "REMERA ML BB",
        "precio": 28300
    },
    "911106030": {
        "nombre": "SHORT BAÑO MICRO",
        "precio": 31800
    },
    "911511002": {
        "nombre": "TRIKINI ALEXIA FANTASIA",
        "precio": 5990
    },
    "911511003": {
        "nombre": "TRAJE DE BAÑO ENTERO FLOR",
        "precio": 1680
    },
    "911511006": {
        "nombre": "TRAJE DE BAÑO ENTERO SIMIL COMPETICIÓN",
        "precio": 790
    },
    "911511007": {
        "nombre": "REMERA CRIS SURF NENE/A",
        "precio": 5990
    },
    "911511008": {
        "nombre": "TRIKINI ALEXIA",
        "precio": 14850
    },
    "911511009": {
        "nombre": "TRAJE DE BAÑO 2 PIEZAS",
        "precio": 4680
    },
    "911511010": {
        "nombre": "TRAJE DE BAÑO ENTERO SIMIL COMPETICIÓN",
        "precio": 5990
    },
    "911511011": {
        "nombre": "REMERA CRIS SURF ML NENE/A COMBINADA C/ESTAMPA",
        "precio": 6990
    },
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "911511013": {
        "nombre": "ENTERO PANDORA",
        "precio": 27300
    },
    "911511014": {
        "nombre": "ENTERO SIRA",
        "precio": 27300
    },
    "911511015": {
        "nombre": "ENTERO MINERVA",
        "precio": 28500
    },
    "911511016": {
        "nombre": "ENTERO NUBE",
        "precio": 28500
    },
    "911511017": {
        "nombre": "2 PIEZAS GEA",
        "precio": 28500
    },
    "911511018": {
        "nombre": "2 PIEZAS LUNA",
        "precio": 28500
    },
    "911511019": {
        "nombre": "ENTERO NALA",
        "precio": 35800
    },
    "911511022": {
        "nombre": "ENTERO BRUMA",
        "precio": 36000
    },
    "911511024": {
        "nombre": "2 PIEZAS MELISA",
        "precio": 36000
    },
    "911511026": {
        "nombre": "ENTERO RUFINA",
        "precio": 56500
    },
<<<<<<< HEAD
    "912106019": {
        "nombre": "SHORT DE BAÑO ESTAMPADO",
        "precio": 47000
    },
=======
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "912128001": {
        "nombre": "SHORT DE BAÑO CRIS N. MICROFIBRA CUADRILLE",
        "precio": 650
    },
    "912128002": {
        "nombre": "SHORT DE BAÑO CRIS N. MICROFIBRA HOJAS",
        "precio": 550
    },
    "912128004": {
        "nombre": "SHORT DE BAÑO CRIS N. MICROFIBRA",
        "precio": 31800
    },
    "912511000": {
        "nombre": "SHORT LYCRA NIÑO LISO",
        "precio": 1180
    },
    "912511001": {
        "nombre": "SHORT LYCRA NIÑO ESTAMPADO",
        "precio": 1250
    },
    "912511002": {
        "nombre": "SHORT APOLO",
        "precio": 34000
    },
    "913213142": {
        "nombre": "CAMPERA ALICURA N.SOFTSHELL",
        "precio": 73500
    },
<<<<<<< HEAD
=======
    "952221140": {
        "nombre": "CALZONCILLO CAMILO PACK X 3",
        "precio": 220
    },
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "941106003": {
        "nombre": "BANDANA FILTRO",
        "precio": 33000
    },
    "941106004": {
        "nombre": "SOMBRERO FILTRO UV",
        "precio": 33000
    },
<<<<<<< HEAD
    "952221140": {
        "nombre": "CALZONCILLO CAMILO PACK X 3",
        "precio": 220
    },
=======
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "951122001": {
        "nombre": "PIJAMA JUANI 2P M/L ESCOCES",
        "precio": 1200
    },
    "951140004": {
        "nombre": "PIJAMA DAMIAN RAYAS 2PZAS.LARGO",
        "precio": 1200
    },
    "951164001": {
        "nombre": "PIJAMA DAMIAN 2P M/L RAY.",
        "precio": 1200
    },
<<<<<<< HEAD
    "U45173020": {
        "nombre": "TAMBUCHA LITORAL",
        "precio": 33120
=======
    "412106109": {
        "nombre": "SHORT DE BAÑO",
        "precio": 61000
    },
    "412106110": {
        "nombre": "SHORT SURF",
        "precio": 57500
    },
    "711106024": {
        "nombre": "VESTIDO IGUAZU",
        "precio": 145500
    },
    "712106017": {
        "nombre": "POLLERA IGUAZU",
        "precio": 97000
    },
    "853511001": {
        "nombre": "ENTERO RUBI",
        "precio": 80500
    },
    "853511002": {
        "nombre": "ENTERO CALIZA",
        "precio": 89500
    },
    "853511003": {
        "nombre": "BIKINI SIENA",
        "precio": 75500
    },
    "853511004": {
        "nombre": "BIKINI SIENA TIRO ALTO",
        "precio": 75500
    },
    "853511005": {
        "nombre": "BIKINI AMBAR LESS",
        "precio": 84000
    },
    "853511006": {
        "nombre": "BIKINI AMBAR VEDETINA",
        "precio": 84000
    },
    "911511027": {
        "nombre": "ENTERO MELINA",
        "precio": 45000
    },
    "911511028": {
        "nombre": "ENTERO DELFINA",
        "precio": 45000
    },
    "911511029": {
        "nombre": "ENTERO MARGARITA",
        "precio": 45000
    },
    "911511030": {
        "nombre": "ENTERO CAMELIA",
        "precio": 45000
    },
    "911511031": {
        "nombre": "2 PIEZAS CAMELIA",
        "precio": 45000
    },
    "911511032": {
        "nombre": "TANKINI FLORENCIA",
        "precio": 45000
    },
    "912511003": {
        "nombre": "BOMBACHA SELENE",
        "precio": 27500
    },
    "912511004": {
        "nombre": "TRAJE DE BAÑO NIÑO",
        "precio": 47000
    },
    "311106111": {
        "nombre": "CHALECO CURRUHUÉ",
        "precio": 112000
    },
    "313142000": {
        "nombre": "ROMPEVIENTO COMODORO",
        "precio": 90500
    },
    "U12106003": {
        "nombre": "PANTALÓN AIMAR",
        "precio": 87000
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "912106047": {
        "nombre": "BIKER FLOREADA",
        "precio": 5570
    },
    "912106048": {
        "nombre": "CALZA LIBELULA",
        "precio": 10170
    },
    "912106049": {
        "nombre": "CALZA FLOR",
        "precio": 10170
    },
    "912139031": {
        "nombre": "PANTALÓN ROSARIO MUY ANGOSTO",
        "precio": 8510
    },
    "911139025": {
        "nombre": "CANGURO RUSTICO",
        "precio": 13530
    },
    "911139026": {
        "nombre": "SHORT IKER",
        "precio": 16000
    },
    "911139027": {
        "nombre": "BUZO ALPARGATAS",
        "precio": 12330
    },
    "911139028": {
        "nombre": "BUZO RUTA",
        "precio": 11160
    },
    "911122162": {
        "nombre": "REMERA HELADOS",
        "precio": 8190
    },
    "911122163": {
        "nombre": "REMERA ALPARGATA",
        "precio": 8190
    },
    "911122164": {
        "nombre": "REMERA LIBELULA",
        "precio": 8420
    },
    "911122165": {
        "nombre": "REMERA VOLADITOS",
        "precio": 7320
    },
    "911122166": {
        "nombre": "MUSCULOSA TUL",
        "precio": 13700
    },
    "911122167": {
        "nombre": "REMERA FRAN",
        "precio": 6080
    },
    "911122168": {
        "nombre": "VESTIDO TUL",
        "precio": 11450
    },
    "911122169": {
        "nombre": "VESTIDO MARIPOSA",
        "precio": 13780
    },
    "911122170": {
        "nombre": "VESTIDO NAVIDAD",
        "precio": 15640
    },
    "911122171": {
        "nombre": "VESTIDO LIBELULA",
        "precio": 18700
    },
    "911122172": {
        "nombre": "VESTIDO FLOR",
        "precio": 9390
    },
    "911106043": {
        "nombre": "TOP ESTAMPADO",
        "precio": 5930
    },
    "911106044": {
        "nombre": "REMERA RUTA",
        "precio": 7660
    },
    "911106045": {
        "nombre": "REMERA SURF",
        "precio": 8000
    },
    "012537000": {
        "nombre": "PANTALÓN FRAN PLUSH",
        "precio": 300
    },
    "012544001": {
        "nombre": "RANITA JULI OSOS",
        "precio": 320
    },
    "012544002": {
        "nombre": "PANTALÓN CHUPIN",
        "precio": 270
    },
<<<<<<< HEAD
=======
    "853511007": {
        "nombre": "ENTERO CALIZA LISO",
        "precio": 78000
    },
    "911511033": {
        "nombre": "2 PIEZAS DELFINA",
        "precio": 45000
    },
    "912106060": {
        "nombre": "TRAJE DE BAÑO RAYADO",
        "precio": 49500
    },
    "412106111": {
        "nombre": "SHORT DE BAÑO ADULTO RAYADO",
        "precio": 68000
    },
    "711530002": {
        "nombre": "CAMISA MILA MC PAPER TOUCH",
        "precio": 62000
    },
    "U11106009": {
        "nombre": "REMERA CARRERA MANGA LARGA",
        "precio": 57500
    },
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "013106004": {
        "nombre": "CAMPERA CIRE ESTRELLAS",
        "precio": 550
    },
    "013106012": {
        "nombre": "CAMPERA CIRE BUHOS",
        "precio": 805
    },
    "013106013": {
        "nombre": "CAMPERA CIRE FLOR",
        "precio": 805
    },
    "013106014": {
        "nombre": "CAMPERA CIRE JUPITER",
        "precio": 950
    },
    "013106015": {
        "nombre": "CAMPERA CIRE DINOS",
        "precio": 950
    },
    "013106016": {
        "nombre": "CHALECO OTTO",
        "precio": 5430
    },
    "013106017": {
        "nombre": "CAMPERA CASTOR",
        "precio": 5990
    },
    "013141010": {
        "nombre": "CAMPERA APOLO",
        "precio": 2160
    },
    "013141011": {
        "nombre": "CHALECO ANGUS",
        "precio": 2070
    },
    "013544002": {
        "nombre": "ENTERITO PATO UNI",
        "precio": 1440
    },
    "013544005": {
        "nombre": "ENTERITO PATO ASTOR",
        "precio": 7250
    },
    "012128004": {
        "nombre": "CAMPERA RIE VOLADO",
        "precio": 3460
    },
    "012128005": {
        "nombre": "CAMPERA RIO COMBINADA",
        "precio": 9160
    },
    "012128006": {
        "nombre": "CHALECO SAN PABLO",
        "precio": 8140
    },
    "012139001": {
        "nombre": "SHORT MATEO RUSTICO",
        "precio": 730
    },
    "012139002": {
        "nombre": "PANTALÓN CHUPIN CON VOLADO",
        "precio": 400
    },
    "012139007": {
        "nombre": "PANTALÓN  CHUPIN EMA (CON VOLADO)",
        "precio": 370
    },
    "012139008": {
        "nombre": "PANTALÓN  CHUPIN ROSARIO",
        "precio": 2500
    },
    "012139009": {
        "nombre": "SHORT EMI (CON VOLADO)",
        "precio": 340
    },
    "012139010": {
        "nombre": "SHORT IKER",
        "precio": 2890
    },
    "012139011": {
        "nombre": "SHORT MATILDA",
        "precio": 3700
    },
    "012139020": {
        "nombre": "PANTALÓN ROMEO MUY ANGOSTO",
        "precio": 8280
    },
    "012139021": {
        "nombre": "PANTALÓN BATIK",
        "precio": 4150
    },
    "012139022": {
        "nombre": "SHORT",
        "precio": 2890
    },
    "012139023": {
        "nombre": "SHORT BATIK",
        "precio": 2250
    },
    "012140002": {
        "nombre": "SHORT MILÁN",
        "precio": 730
    },
    "012140006": {
        "nombre": "SHORT PATO FANTASIA JERSEY BB",
        "precio": 310
    },
    "012140007": {
        "nombre": "SHORT MILA FANTASIA JERSEY BB",
        "precio": 200
    },
    "012140009": {
        "nombre": "CALZA CAMI BAILARINA",
        "precio": 970
    },
    "01214008": {
        "nombre": "SHORT MATILDA BAILARINA",
        "precio": 770
    },
    "012141000": {
        "nombre": "PANTALÓN EROS",
        "precio": 4140
    },
    "012149001": {
        "nombre": "BOMBACHUDO IRIS",
        "precio": 1490
    },
    "012159000": {
        "nombre": "PANTALÓN  ALVARO",
        "precio": 345
    },
    "012159005": {
        "nombre": "CANGURO AMANDA",
        "precio": 18900
    },
    "012159006": {
        "nombre": "CANGURO FELIPE CON CAPUCHA",
        "precio": 20000
    },
    "012164001": {
        "nombre": "RANITA VAINILLA",
        "precio": 3220
    },
    "012164002": {
        "nombre": "RANITA BAMBU",
        "precio": 3220
    },
    "012164003": {
        "nombre": "RANITA JULI",
        "precio": 9870
    },
    "012180000": {
        "nombre": "BUZO MANGA RANGLAN",
        "precio": 3900
    },
    "012118000": {
        "nombre": "PANTALÓN FELIX",
        "precio": 250
    },
    "012118001": {
        "nombre": "PANTALÓN CHUPIN ROSARIO",
        "precio": 650
    },
<<<<<<< HEAD
    "012118002": {
        "nombre": "PANTALÓN PUÑO TUNDRA",
        "precio": 6440
    },
    "012118003": {
        "nombre": "PANTALÓN BOTIJA",
        "precio": 2280
    },
    "012118004": {
        "nombre": "CALZA MANDY",
        "precio": 5290
=======
    "013544005": {
        "nombre": "ENTERITO PATO ASTOR",
        "precio": 7250
    },
    "012128004": {
        "nombre": "CAMPERA RIE VOLADO",
        "precio": 3460
    },
    "012128005": {
        "nombre": "CAMPERA RIO COMBINADA",
        "precio": 9160
    },
    "012128006": {
        "nombre": "CHALECO SAN PABLO",
        "precio": 8140
    },
    "012139001": {
        "nombre": "SHORT MATEO RUSTICO",
        "precio": 730
    },
    "012139002": {
        "nombre": "PANTALÓN CHUPIN CON VOLADO",
        "precio": 400
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "012118018": {
        "nombre": "CALZA CONEJO",
        "precio": 3990
    },
    "012118050": {
        "nombre": "PANTALÓN CARGO UNISEX BEBE",
        "precio": 2280
    },
    "012118051": {
        "nombre": "PANTALÓN INTI",
        "precio": 8300
    },
    "012118052": {
        "nombre": "PANTALÓN FRIZA",
        "precio": 5590
    },
    "012122000": {
        "nombre": "BOMBACHON CATA FIBRANA FANT.",
        "precio": 250
    },
    "012122003": {
        "nombre": "SHORT LUNARES",
        "precio": 1460
    },
    "012122004": {
        "nombre": "PANTALÓN JOGGER HILARIO",
        "precio": 8770
    },
    "012122006": {
        "nombre": "RANITA JULI PAJARITOS",
        "precio": 4140
    },
    "012122007": {
        "nombre": "RANITA JULI CONEJITOS",
        "precio": 4140
    },
    "012122008": {
        "nombre": "RANITA JULI AVIONES",
        "precio": 4140
    },
    "012122009": {
        "nombre": "RANITA JULI PERROS",
        "precio": 4140
    },
    "012122010": {
        "nombre": "RANITA LOBITOS",
        "precio": 4140
    },
    "012122011": {
        "nombre": "CALZA CAMI LIBERTY",
        "precio": 5640
    },
    "012122012": {
        "nombre": "PANTALÓN CHUPIN",
        "precio": 5990
    },
    "012122013": {
        "nombre": "PANTALÓN CHUPIN ROSARIO",
        "precio": 5640
    },
    "011537000": {
        "nombre": "CAMPERA PLUSH SIN CAPUCHA",
        "precio": 23300
    },
    "011544001": {
        "nombre": "CANGURO VOLADOS NENA",
        "precio": 2950
    },
    "011544002": {
        "nombre": "BUZO NENE OSOS",
        "precio": 460
    },
    "011547000": {
        "nombre": "REMERA NENA CORAZON",
        "precio": 310
    },
    "011547001": {
        "nombre": "REMERA NENA CEIBO",
        "precio": 510
    },
    "012101000": {
        "nombre": "PANT. MANU  GAB. CAMOUF. FLOR.",
        "precio": 3900
    },
    "011118006": {
        "nombre": "BUZO BONO",
        "precio": 1290
    },
    "011118013": {
        "nombre": "CANGURO RENATO",
        "precio": 11500
    },
    "011118014": {
        "nombre": "BUZO CHARLY",
        "precio": 18300
    },
    "011118015": {
        "nombre": "BUZO PRIMAVERA",
        "precio": 6440
    },
    "011118016": {
        "nombre": "BUZO LOS GARCIAS",
        "precio": 18900
    },
    "011118017": {
        "nombre": "BUZO MINI",
        "precio": 20000
    },
    "011118018": {
        "nombre": "BUZO VOLADOS",
        "precio": 12840
    },
    "011118019": {
        "nombre": "ENTERITO FRISA",
        "precio": 7920
    },
    "011118020": {
        "nombre": "BUZO CANGURO",
        "precio": 9410
    },
    "011122001": {
        "nombre": "VESTIDO CATA ROMBOS",
        "precio": 1200
    },
    "011122002": {
        "nombre": "REMERA SALVADOR ESCOTE V",
        "precio": 1200
    },
    "011122004": {
        "nombre": "BODIE FRANCHI",
        "precio": 560
    },
    "011122021": {
        "nombre": "BODIE ANDIE",
        "precio": 4990
    },
    "011122022": {
        "nombre": "BODIE ANDI  ARCO IRIS",
        "precio": 1520
    },
    "011122023": {
        "nombre": "BODIE ANDIE ESPACIO",
        "precio": 1460
    },
    "011122024": {
        "nombre": "BODIE ANDIE CACHORRO BOINA",
        "precio": 1520
    },
    "011122025": {
        "nombre": "ENTERITO PATO SOÑADORA",
        "precio": 4490
    },
    "011122026": {
        "nombre": "ENTERITO PATO MERCURIO",
        "precio": 4490
    },
    "011122029": {
        "nombre": "VESTIDO LEONOR",
        "precio": 3960
    },
    "011122035": {
        "nombre": "REMERA LOLITA",
        "precio": 7300
    },
    "011122036": {
        "nombre": "REMERA ELLIOT",
        "precio": 3990
    },
    "011122037": {
        "nombre": "REMERA BOLSILLO JIRAFAS",
        "precio": 2370
    },
    "011122038": {
        "nombre": "BODIE SKATE ADAM",
        "precio": 4990
    },
    "011122039": {
        "nombre": "REMERA SKATE MATEU",
        "precio": 3990
    },
    "011122040": {
        "nombre": "BODIE MARIPOSAS",
        "precio": 15000
    },
    "011122041": {
        "nombre": "REMERA MONARCA",
        "precio": 4250
    },
    "011122042": {
        "nombre": "REMERA MIL AMORES",
        "precio": 4250
    },
    "011122043": {
        "nombre": "ENTERITO PETIT",
        "precio": 6510
    },
    "011122044": {
        "nombre": "ENTERITO JUANA",
        "precio": 6510
    },
    "011122045": {
        "nombre": "BODIE ABRAZO",
        "precio": 4490
    },
    "011122046": {
        "nombre": "REMERA SONRISA",
        "precio": 7300
    },
    "011122047": {
        "nombre": "BODIE FRAN CONEJITOS",
        "precio": 7040
    },
    "011122049": {
        "nombre": "BODIE FRAN CORAZONES",
        "precio": 3600
    },
    "011122051": {
        "nombre": "BODIE MILA CRUZADO BOSQUE",
        "precio": 3990
    },
    "011122053": {
        "nombre": "BODIE FRANCO EMOJI",
        "precio": 7040
    },
    "011122054": {
        "nombre": "BODIE FRANCO SURFEANDO",
        "precio": 7040
    },
    "011122055": {
        "nombre": "BODIE FRAN VANS",
        "precio": 7320
    },
    "011122059": {
        "nombre": "REMERA MAGUI CONEJOS",
        "precio": 7400
    },
    "011122060": {
        "nombre": "REMERA MAGUI BONITA",
        "precio": 7480
    },
    "011122061": {
        "nombre": "REMERA MAGUI CARACOLA",
        "precio": 7480
    },
    "011122064": {
        "nombre": "REMERA MAITE",
        "precio": 7320
    },
    "011122065": {
        "nombre": "MUSCULOSA PURA",
        "precio": 6790
    },
    "011122067": {
        "nombre": "REMERA FRAN SURFEANDO",
        "precio": 7550
    },
    "011122068": {
        "nombre": "REMERA FRAN EMOJI",
        "precio": 7110
    },
    "011122069": {
        "nombre": "REMERA FRAN CABALLOS",
        "precio": 7870
    },
    "011122073": {
        "nombre": "VESTIDO BOSQUE",
        "precio": 9020
    },
    "011122074": {
        "nombre": "BODIE ANDI PAJAROS",
        "precio": 6120
    },
    "011122075": {
        "nombre": "BODIE ANDI CONEJOS",
        "precio": 6120
    },
    "011122076": {
        "nombre": "BODIE ANDIE AUTOS",
        "precio": 6120
    },
    "011122077": {
        "nombre": "BODIE ANDIE BEAGLE",
        "precio": 6120
    },
    "011122078": {
        "nombre": "REMERA CONEJOS",
        "precio": 5340
    },
    "011122079": {
        "nombre": "REMERA TRANSPORTE",
        "precio": 5340
    },
    "011122080": {
        "nombre": "BODIE ANDI PAJARITOS",
        "precio": 6170
    },
    "011122081": {
        "nombre": "BODIE ANDIE CONEJITOS",
        "precio": 6170
    },
    "011122082": {
        "nombre": "BODIE ANDIE AVIONES",
        "precio": 6170
    },
    "011122083": {
        "nombre": "BODIE ANDIE PERRITOS",
        "precio": 6170
    },
    "011122084": {
        "nombre": "BODIE ANDIE LOBITOS",
        "precio": 6170
    },
    "011122085": {
        "nombre": "ENTERITO PATO CONEJITOS",
        "precio": 8090
    },
    "011122086": {
        "nombre": "ENTERITO PATO AVIONES",
        "precio": 8090
    },
    "011122087": {
        "nombre": "ENTERITO PATO PERRITOS",
        "precio": 8090
    },
    "011122088": {
        "nombre": "ENTERITO LOBOS",
        "precio": 8090
    },
    "011122089": {
        "nombre": "BODIE ANDIE PACK X3",
        "precio": 13160
    },
    "011122090": {
        "nombre": "MEDIA POLERA",
        "precio": 5400
    },
<<<<<<< HEAD
=======
    "012118002": {
        "nombre": "PANTALÓN PUÑO TUNDRA",
        "precio": 6440
    },
    "012118003": {
        "nombre": "PANTALÓN BOTIJA",
        "precio": 2280
    },
    "012118004": {
        "nombre": "CALZA MANDY",
        "precio": 5290
    },
    "012101002": {
        "nombre": "PANTALÓN GABARDINA ELASTICO",
        "precio": 18900
    },
    "012102000": {
        "nombre": "PANTALÓN CORDEROY ELASTICO",
        "precio": 520
    },
    "012103141": {
        "nombre": "RANITA JULI INTERLOOK",
        "precio": 3220
    },
    "011108021": {
        "nombre": "CAMPERA MICROPOLAR",
        "precio": 9430
    },
    "011108022": {
        "nombre": "CHALECO MICROPOLAR",
        "precio": 8930
    },
    "011118002": {
        "nombre": "CANGURO NINA",
        "precio": 880
    },
    "011118003": {
        "nombre": "CANGURO PIPE",
        "precio": 880
    },
    "011118004": {
        "nombre": "CANGURO PUÑO ZUMBA",
        "precio": 2860
    },
    "011118005": {
        "nombre": "BUZO SAMY",
        "precio": 1290
    },
    "012139007": {
        "nombre": "PANTALÓN  CHUPIN EMA (CON VOLADO)",
        "precio": 370
    },
    "012139008": {
        "nombre": "PANTALÓN  CHUPIN ROSARIO",
        "precio": 2500
    },
    "011122091": {
        "nombre": "REMERA MAITENA",
        "precio": 4260
    },
    "011122092": {
        "nombre": "REMERA MAITENA LISA",
        "precio": 5750
    },
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "011122093": {
        "nombre": "REMERA PAJAROS PICAFLOR",
        "precio": 5640
    },
    "011122094": {
        "nombre": "REMERA GATITOS",
        "precio": 5640
    },
    "011122095": {
        "nombre": "REMERA FRAN DALMATA",
        "precio": 5640
    },
    "011122097": {
        "nombre": "REMERA FRAN AVIADOR",
        "precio": 5640
    },
    "011122098": {
        "nombre": "REMERA FRAN",
        "precio": 4580
    },
    "011122099": {
        "nombre": "BUZO CUELLO SMOKING",
        "precio": 12420
    },
    "011122100": {
        "nombre": "MUSCULOSA PURA",
        "precio": 6760
    },
    "011122101": {
        "nombre": "REMERA VOLADOS",
        "precio": 7410
    },
    "011122102": {
        "nombre": "BODIE RAYADO",
        "precio": 5850
    },
    "011122103": {
        "nombre": "REMERA RAYADA",
        "precio": 5980
    },
    "011122104": {
        "nombre": "BODIE HELADITOS",
        "precio": 8090
    },
    "011122105": {
        "nombre": "BODIE COCO",
        "precio": 8090
    },
    "011122106": {
        "nombre": "BODIE RUTA",
        "precio": 7430
    },
    "011122107": {
        "nombre": "BODIE SURF",
        "precio": 7430
    },
    "011122108": {
        "nombre": "BODIE MILA MARIPOSA",
        "precio": 7820
    },
    "011122109": {
        "nombre": "BODIE MILA FLOR",
        "precio": 7820
    },
    "011138000": {
        "nombre": "BODIE POLO GASPAR M/C PIQUE RAY.",
        "precio": 320
    },
    "011139000": {
        "nombre": "CANGURO GABI RUSTICO FLORES",
        "precio": 530
    },
    "011139001": {
        "nombre": "CANGURO GABI RUSTICO CAMOUF.",
        "precio": 410
    },
    "011139002": {
        "nombre": "CANGURO CON VOLADO",
        "precio": 20000
    },
    "011139003": {
        "nombre": "BUZO  PAJARITOS (ESTAMPA)",
        "precio": 1890
    },
    "011139004": {
        "nombre": "BUZO CON CAPUCHA",
        "precio": 1100
    },
    "011139007": {
        "nombre": "BUZO AZUL CAMELLITOS",
        "precio": 1000
    },
    "011139008": {
        "nombre": "BUZO AZUL PAJARITOS",
        "precio": 5900
    },
    "012101002": {
        "nombre": "PANTALÓN GABARDINA ELASTICO",
        "precio": 18900
    },
    "012102000": {
        "nombre": "PANTALÓN CORDEROY ELASTICO",
        "precio": 520
    },
    "012103141": {
        "nombre": "RANITA JULI INTERLOOK",
        "precio": 3220
    },
    "011108021": {
        "nombre": "CAMPERA MICROPOLAR",
        "precio": 9430
    },
    "011108022": {
        "nombre": "CHALECO MICROPOLAR",
        "precio": 8930
    },
    "011118002": {
        "nombre": "CANGURO NINA",
        "precio": 880
    },
    "011118003": {
        "nombre": "CANGURO PIPE",
        "precio": 880
    },
    "011118004": {
        "nombre": "CANGURO PUÑO ZUMBA",
        "precio": 2860
    },
    "011118005": {
        "nombre": "BUZO SAMY",
        "precio": 1290
    },
    "011139009": {
        "nombre": "BUZO AZUL ESTAMPA RAYUELA",
        "precio": 1600
    },
    "011139010": {
        "nombre": "BUZO AZUL ESTAMPA PLAZA",
        "precio": 7300
    },
    "011139011": {
        "nombre": "BUZO AZUL ESTAMPA PECES",
        "precio": 795
    },
    "011139013": {
        "nombre": "CANGURO JOAQUIN",
        "precio": 20000
    },
    "011139014": {
        "nombre": "BUZO CEREZAS",
        "precio": 4230
    },
    "011139015": {
        "nombre": "BUZO CIRCULOS",
        "precio": 6300
    },
    "011139016": {
        "nombre": "BUZO MASHA",
        "precio": 4240
    },
    "011140040": {
        "nombre": "REMERA FRAN ESTAMPADA GRUAS",
        "precio": 270
    },
    "011140041": {
        "nombre": "REMERA FRAN ESTAMPADA TREN",
        "precio": 270
    },
    "011140046": {
        "nombre": "MUSCULOSA AMANDA (CON VOLADO EN RUEDO)",
        "precio": 2300
    },
    "011140047": {
        "nombre": "REMERA JULIA RAYUELA (CON MANGA MURCIELAGO)",
        "precio": 950
    },
    "011140048": {
        "nombre": "BODIE FRANCESCA LISO RAYUELA (C/ VOLADO HOMBRO)",
        "precio": 380
    },
    "011140050": {
        "nombre": "BODIE FRANCO LISO PECES",
        "precio": 970
    },
    "011140051": {
        "nombre": "BODIE FRANCO LISO MOTO",
        "precio": 370
    },
    "011140054": {
        "nombre": "REMERA SALVADOR ESCOTE V ESTAMPA MOTO",
        "precio": 3840
    },
    "011140055": {
        "nombre": "BODIE FRAN FLORCITAS",
        "precio": 7360
    },
    "011140056": {
        "nombre": "BODIE FRANCO SURF",
        "precio": 1060
    },
    "011140057": {
        "nombre": "BODIE FRAN MOÑOS",
        "precio": 8280
    },
    "011140058": {
        "nombre": "BODIE MASHA",
        "precio": 1060
    },
    "011140061": {
        "nombre": "REMERA LIA",
        "precio": 2690
    },
    "011140062": {
        "nombre": "VESTIDO VIOLETA",
        "precio": 1190
    },
    "011140063": {
        "nombre": "BODIE FRANCO",
        "precio": 1040
    },
    "011140064": {
        "nombre": "REMERA FRAN",
        "precio": 8420
    },
    "011140070": {
        "nombre": "REMERA MAGUI ASH",
        "precio": 1410
    },
    "011140072": {
        "nombre": "REMERA FRAN  MI PERRO ATHOS",
        "precio": 1490
    },
    "011140075": {
        "nombre": "REMERA ZOE LISA - FANTASIA",
        "precio": 8400
    },
    "011140076": {
        "nombre": "VESTIDO FORMITAS",
        "precio": 1190
    },
    "011140077": {
        "nombre": "VESTIDO CEBRITA PILAR",
        "precio": 1130
    },
    "011140078": {
        "nombre": "REMERA MAI FLORES",
        "precio": 1060
    },
    "011140079": {
        "nombre": "BODIE MAGNOLIA",
        "precio": 1100
    },
    "011140080": {
        "nombre": "REMERA MAGNOLIA",
        "precio": 1100
    },
    "011140081": {
        "nombre": "REMERA LUCAS C/ BOLSILLO",
        "precio": 11340
    },
    "011140082": {
        "nombre": "REMERA FRAN TABLAS",
        "precio": 950
    },
    "011140083": {
        "nombre": "REMERA FRAN FLASH",
        "precio": 880
    },
    "011140084": {
        "nombre": "BODIE FRAN CORAZONCITOS",
        "precio": 7040
    },
    "011140085": {
        "nombre": "BODIE FRAN AMOR",
        "precio": 7040
    },
    "011140089": {
        "nombre": "REMERA MAGUI SIENA",
        "precio": 6670
    },
    "011140090": {
        "nombre": "REMERA MAGUI BLANCA",
        "precio": 6670
    },
    "011149000": {
        "nombre": "VESTIDO ALBA MOÑO CON ELÁSTICO PLUMETI",
        "precio": 470
    },
    "011149010": {
        "nombre": "VESTIDO ALBA IRIS",
        "precio": 14800
    },
    "011151002": {
        "nombre": "BODIE FRANCISCA RAYADO CON VOLADO EN CUELLO",
        "precio": 800
    },
    "011151004": {
        "nombre": "ENTERITO RAYADO NENA CON VOLADO EN CUELLO",
        "precio": 1800
    },
    "011164005": {
        "nombre": "BODIE ANDY ESTAMPA NENE OSOS",
        "precio": 360
    },
    "011164008": {
        "nombre": "BODIE ANDY ESTAMPA BAMBI",
        "precio": 360
    },
    "011164009": {
        "nombre": "BODIE ANDY ESTAMPA PERRITO",
        "precio": 560
    },
    "011164015": {
        "nombre": "BODIE ANDI  LISA",
        "precio": 15000
    },
    "011164016": {
        "nombre": "BODIE ANDIE SIMÓN",
        "precio": 13300
    },
    "011164017": {
        "nombre": "BODIE ANDIE MI PERRO ZURY",
        "precio": 870
    },
    "011164018": {
        "nombre": "BODIE ANDIE MINI",
        "precio": 15000
    },
    "011164019": {
        "nombre": "REMERA MINI BRANDY",
        "precio": 4990
    },
    "011164020": {
        "nombre": "BODIE ANDIE PINKY",
        "precio": 4990
    },
    "011164021": {
        "nombre": "BODIE ROCK",
        "precio": 4990
    },
    "011164022": {
        "nombre": "BODIE JIRAFAS",
        "precio": 4990
    },
    "011164023": {
        "nombre": "BODIE ANDIE ALICE",
        "precio": 4990
    },
    "011164024": {
        "nombre": "BODIE JOGGIE",
        "precio": 4990
    },
    "011164025": {
        "nombre": "ENTERITO BRUNA",
        "precio": 6670
    },
    "011164026": {
        "nombre": "ENTERITO AMBER",
        "precio": 6670
    },
    "011166000": {
        "nombre": "VESTIDO IRENE (ESTAMPADO FIBRANA)",
        "precio": 490
    },
    "011508001": {
        "nombre": "VESTIDO ACHI FLOREADO",
        "precio": 42800
    },
    "011508002": {
        "nombre": "VESTIDO ACHI CORAZONES",
        "precio": 5640
    },
    "041141000": {
        "nombre": "GORRO ASTON (PACK X4)",
        "precio": 2030
    },
    "042412141": {
        "nombre": "BABERO BADANA",
        "precio": 580
    },
    "042412142": {
        "nombre": "BABERO BADANA CON BROCHE",
        "precio": 2640
    },
    "045106000": {
        "nombre": "MANTA PELUDA",
        "precio": 2270
    },
    "045106002": {
        "nombre": "MANTA CORDERITO",
        "precio": 4210
    },
    "045122000": {
        "nombre": "TOALLA OLI M.FANTASIA",
        "precio": 700
    },
    "045122005": {
        "nombre": "OSO AMANCIO",
        "precio": 5850
    },
    "045122009": {
        "nombre": "BABITAS PACK X 6",
        "precio": 12770
    },
    "045122010": {
        "nombre": "MUÑECO AMIGURUMIS",
        "precio": 9110
    },
    "045122011": {
        "nombre": "MANTA CONEJITOS",
        "precio": 7990
    },
    "045122012": {
        "nombre": "MANTA TRANSPORTE",
        "precio": 7990
    },
    "045122013": {
        "nombre": "MANTA BEAGLE",
        "precio": 7990
    },
    "045122014": {
        "nombre": "MANTA LOBITOS",
        "precio": 7990
    },
    "045122015": {
        "nombre": "MANTA BAMBULA",
        "precio": 7820
    },
    "045140000": {
        "nombre": "BABITA LUCIA PACK X 2 FANTASIA",
        "precio": 160
    },
    "045140001": {
        "nombre": "BABERO MARTU CHICO FANTASIA",
        "precio": 160
    },
    "045140004": {
        "nombre": "MANTA MILÁN",
        "precio": 790
    },
    "045164005": {
        "nombre": "ALMOHADITA DE APEGO",
        "precio": 1270
    },
    "045170000": {
        "nombre": "CAMBIADOR CRUZ",
        "precio": 345
    },
    "000173000": {
        "nombre": "PORTACHUPETE",
        "precio": 15730
    },
    "000173001": {
        "nombre": "CAMBIADOR",
        "precio": 7130
    },
    "000173002": {
        "nombre": "CONTENEDOR",
        "precio": 6950
    },
    "011106005": {
        "nombre": "CANGURO JUANI",
        "precio": 9430
    },
    "011106006": {
        "nombre": "CHALECO CRUZ",
        "precio": 4600
    },
    "011106007": {
        "nombre": "ENTERITO LACAR",
        "precio": 9780
    },
    "012106001": {
        "nombre": "CALZA CAMI BEBE LANILLA RAY.",
        "precio": 1520
    },
    "012106002": {
        "nombre": "CANGURO JUANI CON PIEL",
        "precio": 29900
    },
    "012500000": {
        "nombre": "PANTALÓN MANU DENIM UNISEX",
        "precio": 3990
    },
    "012500001": {
        "nombre": "PANTALÓN MANU DENIM UNISEX",
        "precio": 1980
    },
    "011139020": {
        "nombre": "CANGURO CONI/ PEDRO",
        "precio": 1740
    },
    "011139021": {
        "nombre": "BUZO PARAÍSO -BUZO MI MUNDO",
        "precio": 1460
    },
    "011139027": {
        "nombre": "CANGURO BATIK",
        "precio": 7830
    },
    "011139030": {
        "nombre": "BUZO BONITA",
        "precio": 9110
    },
    "011139031": {
        "nombre": "BUZO PALMERAS",
        "precio": 9110
    },
    "011139032": {
        "nombre": "BUZO BORDADO",
        "precio": 9520
    },
    "011140001": {
        "nombre": "BODIE SOFI M/C ENVIVADO",
        "precio": 2880
    },
    "011140002": {
        "nombre": "VESTIDO AMBAR FANTASIA",
        "precio": 990
    },
    "011140006": {
        "nombre": "BODIE GASPAR POLO M/C",
        "precio": 340
    },
    "011140012": {
        "nombre": "REMERA CAMI M/C",
        "precio": 260
    },
    "011140013": {
        "nombre": "BODIE POLO GASPAR M/L",
        "precio": 390
    },
    "011140015": {
        "nombre": "VESTIDO SAMI JERSEY FANT.",
        "precio": 450
    },
    "011140016": {
        "nombre": "REMERA FRAN  M/C SUBMARINO",
        "precio": 970
    },
    "011140022": {
        "nombre": "REMERA FRAN",
        "precio": 390
    },
    "011140023": {
        "nombre": "REMERA OLAS  BB",
        "precio": 2690
    },
    "011140032": {
        "nombre": "REMERA MAGUI MOÑOS",
        "precio": 970
    },
    "011140034": {
        "nombre": "REMERA FRAN ESTAMPADA CARTELES",
        "precio": 1040
    },
    "011140035": {
        "nombre": "BODIE ANDI CAMIONES",
        "precio": 270
    },
    "011140036": {
        "nombre": "BODIE ANDI AMOR",
        "precio": 280
    },
    "011140037": {
        "nombre": "BODIE FRANCO RAYADO",
        "precio": 8280
    },
    "011140038": {
        "nombre": "REMERA NENA PERRITO",
        "precio": 350
    },
    "011140039": {
        "nombre": "REMERA NENA BAMBI VOLADO HOMBRO",
        "precio": 450
    },
    "012500003": {
        "nombre": "SHORT LUNARES",
        "precio": 1460
    },
    "012508001": {
        "nombre": "CALZA CAMI MODAL FANT.",
        "precio": 2170
    },
    "012508002": {
        "nombre": "CALZA CAMI FANTASÍA FLORES",
        "precio": 350
    },
    "012508003": {
        "nombre": "CALZA CAMI FANTASÍA FRUTILLAS",
        "precio": 240
    },
    "012508004": {
        "nombre": "CALZA CAMI FLORES BAMBI",
        "precio": 260
    },
    "012508005": {
        "nombre": "CALZA CAMI FLORES",
        "precio": 260
    },
    "012508008": {
        "nombre": "POLLERA VOLADO BOSQUE",
        "precio": 8280
    },
    "011140026": {
        "nombre": "REMERA FRAN ESTAMPADA ZAPATILLA",
        "precio": 300
    },
    "011140027": {
        "nombre": "BODIE REBECA (BRETEL Y VOLADO)",
        "precio": 450
    },
    "011140028": {
        "nombre": "REMERA MAGUI PAZ CON ESTAMPA AMOR",
        "precio": 350
    },
    "011140029": {
        "nombre": "REMERA MAGUI PAZ CON ESTAMPA FLAMENCOS",
        "precio": 1040
    },
    "011140030": {
        "nombre": "MUSCULOSA AMALIA VOLADO EN SISA",
        "precio": 210
    },
    "011140031": {
        "nombre": "BODIE MAGUI PARAISO",
        "precio": 1020
    },
    "012508009": {
        "nombre": "CALZA CAMI FLOREADA",
        "precio": 8230
    },
    "131106004": {
        "nombre": "CAMPERA CIRE ESTRELLAS",
        "precio": 1620
    },
<<<<<<< HEAD
    "U44122002": {
        "nombre": "CINTO FRESNO GALÓN 35MM",
        "precio": 21000
    },
    "011122091": {
        "nombre": "REMERA MAITENA",
        "precio": 4260
    },
    "011122092": {
        "nombre": "REMERA MAITENA LISA",
        "precio": 5750
    },
    "U44134000": {
        "nombre": "CINTO TACHAS",
        "precio": 35700
    },
    "U80134001": {
        "nombre": "BILLETERA CON CIERRE",
        "precio": 52500
    },
    "U80134002": {
        "nombre": "BILLETERA OLIVA",
        "precio": 39000
    },
    "U80134003": {
        "nombre": "TARJETERO OLMO",
        "precio": 25500
    },
    "U81101000": {
        "nombre": "BOLSO COLSA",
        "precio": 195500
    },
    "U81106000": {
        "nombre": "NECESSAIRE PATAGONIA",
        "precio": 43000
    },
    "U82106000": {
        "nombre": "MOCHILA EZEIZA",
        "precio": 116000
    },
    "U82106001": {
        "nombre": "MOCHILA MAR DEL PLATA",
        "precio": 135500
    },
    "U82106002": {
        "nombre": "BOLSO DE VIAJE PATAGONIA",
        "precio": 135500
    },
    "U82106003": {
        "nombre": "MOCHILA PATAGONIA",
        "precio": 125000
    },
    "U82106004": {
        "nombre": "VALIJA PATAGONIA CHICA",
        "precio": 217000
    },
    "U82106005": {
        "nombre": "VALIJA PATAGONIA GRANDE",
        "precio": 247000
    },
    "U82116000": {
        "nombre": "RIÑONERA NARANJOS",
        "precio": 42800
    },
    "U82116001": {
        "nombre": "TERMERA ARENA LONA",
        "precio": 112500
    },
    "U82106006": {
        "nombre": "BOLSO DE MANO PATAGONIA",
        "precio": 74000
    },
    "U82116002": {
        "nombre": "MORRAL ARIAS UNISEX",
        "precio": 32000
    },
    "U82116004": {
        "nombre": "MORRAL QUILA",
        "precio": 130000
    },
    "U82134000": {
        "nombre": "TERMERA ARENA GAMUZON",
        "precio": 158700
    },
    "U82134002": {
        "nombre": "MOCHILA CAUCE",
        "precio": 35500
    },
    "U82157000": {
        "nombre": "RIÑONERA HUELLA",
        "precio": 16500
    },
    "U82157001": {
        "nombre": "MOCHILA TRAVESÍA | PLEGABLE",
        "precio": 64000
    },
    "U82157002": {
        "nombre": "MOCHILA RODADA",
        "precio": 199500
    },
    "U89134000": {
        "nombre": "FUNDA PORTA NOTEOOK",
        "precio": 19550
    },
    "U89134001": {
        "nombre": "RIñONERA PALACIO",
        "precio": 98900
    },
    "U00173507": {
        "nombre": "CANDADO PAMPERO",
        "precio": 10500
    },
    "844134016": {
        "nombre": "CINTO PAMPA",
        "precio": 24000
    },
    "844134017": {
        "nombre": "CINTO HERRADURA 30MM",
        "precio": 26500
    },
    "844134018": {
        "nombre": "CINTO TILO 40MM",
        "precio": 27000
    },
    "844134019": {
        "nombre": "CINTO MALVA",
        "precio": 27000
    },
    "U82106012": {
        "nombre": "RIÑONERA PEHUEN-CÓ",
        "precio": 89000
    },
    "U82106013": {
        "nombre": "RIÑONERA MONTE HERMOSO",
        "precio": 89000
    },
    "444134013": {
        "nombre": "CINTO RETAMO",
        "precio": 34500
    },
    "441106010": {
        "nombre": "CINTO TIMBÓ",
        "precio": 23000
    },
    "882116106": {
        "nombre": "BANDOLERA VALLE AZUL",
        "precio": 70000
    },
    "882116107": {
        "nombre": "CARTERA CRUZ DEL SUR",
        "precio": 86500
    },
    "U82116005": {
        "nombre": "NECESER SAN BENITO",
        "precio": 36500
    },
    "880106000": {
        "nombre": "FICHERO PEHUEN-CÓ",
        "precio": 67000
    },
    "U80106000": {
        "nombre": "BILLETERA MONTE HERMOSO",
        "precio": 45000
    },
    "U82106014": {
        "nombre": "MOCHILA MONTE HERMOSO",
        "precio": 159000
    },
    "U82106016": {
        "nombre": "MOCHILA LAS TONINAS",
        "precio": 139000
    },
    "U82157003": {
        "nombre": "BOLSO RUTA | PLEGABLE",
        "precio": 109000
    },
    "U82157004": {
        "nombre": "BOLSO CRUCE",
        "precio": 77000
    },
    "881122000": {
        "nombre": "NECESER FEBO",
        "precio": 33000
    },
    "881134112": {
        "nombre": "BILLETERA PAMPA",
        "precio": 62000
    },
    "882122000": {
        "nombre": "CARTERA FEBO",
        "precio": 66500
    },
    "882122001": {
        "nombre": "TOTE TANDIL",
        "precio": 112500
    },
    "882122002": {
        "nombre": "BOLSO BALCARCE",
        "precio": 147000
    },
    "882134128": {
        "nombre": "BANDOLERA TIENTO",
        "precio": 89000
    },
    "882134129": {
        "nombre": "CARTERA TIENTO",
        "precio": 149000
    },
    "444134014": {
        "nombre": "CINTO QUEBRACHO",
        "precio": 37500
    },
    "844134021": {
        "nombre": "CINTO PENSAMIENTO",
        "precio": 35500
    },
    "478134108": {
        "nombre": "MATE CALABAZA NATURAL",
        "precio": 39500
    },
    "844134022": {
        "nombre": "CINTO VETA",
        "precio": 39500
    },
    "U45134011": {
        "nombre": "LLAVERO TIENTO",
        "precio": 9500
    },
    "U82134004": {
        "nombre": "MATERA NOGAL",
        "precio": 89000
    },
    "944122004": {
        "nombre": "CINTO FRESNO INFANTIL",
        "precio": 21000
=======
    "U45173020": {
        "nombre": "TAMBUCHA LITORAL",
        "precio": 33120
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "000134000": {
        "nombre": "COLLAR PARA PERRO MENDIETA 15MM",
        "precio": 3270
    },
    "000134001": {
        "nombre": "COLLAR PARA PERRO MENDIETA 25MM",
        "precio": 3580
    },
    "000134002": {
        "nombre": "COLLAR PARA PERRO MENDIETA 40MM",
        "precio": 4800
    },
    "382221116": {
        "nombre": "MOCHILA IÑAMBU LONA",
        "precio": 2350
    },
<<<<<<< HEAD
=======
    "471134000": {
        "nombre": "TERMERA OLMOS",
        "precio": 155000
    },
    "471154000": {
        "nombre": "TERMERA CABRERA GAMUZON",
        "precio": 2620
    },
    "471154001": {
        "nombre": "TERMERA CHAMPAQUI",
        "precio": 94800
    },
    "472134100": {
        "nombre": "PORTANAIPES",
        "precio": 4590
    },
    "478134100": {
        "nombre": "MATE PAMPERO BOCA ANCHA",
        "precio": 43500
    },
    "478134101": {
        "nombre": "MATE PAMPERO BOCA CHICA",
        "precio": 35500
    },
    "478134102": {
        "nombre": "JUEGO PARA ASADA PAMPERO CUERO",
        "precio": 1980
    },
    "478134103": {
        "nombre": "MATE CHAMPAQUÍ TRES PATAS",
        "precio": 40000
    },
    "478163100": {
        "nombre": "BOMBILLA PAMPERO",
        "precio": 12500
    },
    "480134000": {
        "nombre": "BILLETERA ALERCE H.COMB.LONA",
        "precio": 21900
    },
    "480141134": {
        "nombre": "BILLETERA CAUQUEN C/SOLAPA",
        "precio": 335
    },
    "480154000": {
        "nombre": "BILLETERA MISTOL H.GAMUZON",
        "precio": 2400
    },
    "489011144": {
        "nombre": "NESESSAIRE PICABUEY CORDURA CHICO",
        "precio": 1190
    },
    "489116004": {
        "nombre": "NECESSAIRE PICABUEY LONA CHICO",
        "precio": 33000
    },
    "489134001": {
        "nombre": "PORTAFOLIO MACA C.SEMITERMINADO",
        "precio": 1093
    },
    "489144000": {
        "nombre": "NESESSAIRE PICABUEY CORDURA.CHICO",
        "precio": 421
    },
    "489144003": {
        "nombre": "NESESSAIRE PICABUEY CORDURA GDE.",
        "precio": 635
    },
    "489144004": {
        "nombre": "NECESSAIRE PICABUEY CORDURA GDE",
        "precio": 1780
    },
    "489911116": {
        "nombre": "PORTAFOLIO MACA LONA",
        "precio": 778
    },
    "445134100": {
        "nombre": "LLAVERO PAMPERO PACK X 6",
        "precio": 3710
    },
    "445134101": {
        "nombre": "LLAVERO LORETO PACK X 6",
        "precio": 3710
    },
    "445134102": {
        "nombre": "LLAVERO TARTAGAL C MOSQUETON PACK X 6",
        "precio": 3710
    },
    "481115100": {
        "nombre": "BILLETERA ROJAS H VAQUETA PACK X 12",
        "precio": 835
    },
    "481116000": {
        "nombre": "BOLSO CAIMAN LONA",
        "precio": 6950
    },
    "481134101": {
        "nombre": "BILLETERA ROJAS H FLOTTER",
        "precio": 39000
    },
    "489116005": {
        "nombre": "NECESSAIRE PICABUEY LONA GRANDE",
        "precio": 39000
    },
    "489116006": {
        "nombre": "NECESSAIRE AMAPOLA",
        "precio": 24900
    },
    "481331116": {
        "nombre": "BOLSO YABIRU LONA GDE",
        "precio": 87400
    },
    "481331144": {
        "nombre": "BOLSO CORMORAN CORDURA PLEG.",
        "precio": 29900
    },
    "481331146": {
        "nombre": "BOLSO CORMORAN PLEGABLE C.SEMITERM.",
        "precio": 154000
    },
    "481332146": {
        "nombre": "BOLSO BIGUA C.SEMITERMINADO",
        "precio": 38870
    },
    "482116001": {
        "nombre": "MOCHILA HORNERO LONA",
        "precio": 3300
    },
    "482116003": {
        "nombre": "BOLSO MARINERO",
        "precio": 23920
    },
    "482116004": {
        "nombre": "BOLSO ARIEL ( CILINDRO)",
        "precio": 137800
    },
    "482116005": {
        "nombre": "MORRAL POTRERILLOS",
        "precio": 8280
    },
    "482157002": {
        "nombre": "MOCHILA HORNERO RIPSTOP",
        "precio": 1130
    },
    "441106009": {
        "nombre": "CINTO GALÓN SAUCE 35MM",
        "precio": 26500
    },
    "481134103": {
        "nombre": "BILLETERA ROJAS CON VOLANTE",
        "precio": 960
    },
    "481134104": {
        "nombre": "MORRAL ACASSUSO",
        "precio": 101000
    },
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "444106000": {
        "nombre": "CINTO SAUCE COMB.40 SOGA",
        "precio": 32500
    },
    "444134001": {
        "nombre": "CINTO SAUCO GRANEADO 40MM",
        "precio": 2050
    },
    "444134002": {
        "nombre": "CINTO PASADOR METALICO CON FILETE",
        "precio": 2050
    },
    "444134003": {
        "nombre": "CINTO ALCORTA",
        "precio": 27400
    },
    "444130000": {
        "nombre": "CINTO COIHUE LISO 40 C.CRUDO",
        "precio": 480
    },
    "444134000": {
        "nombre": "CINTO CHAÑAR 40 C/COSTURA",
        "precio": 2880
    },
    "444134004": {
        "nombre": "CINTO BORDADO LARREA",
        "precio": 46000
    },
    "444134005": {
        "nombre": "CINTO HEBILLA FORRADO 35 MM",
        "precio": 24700
    },
    "444134006": {
        "nombre": "CINTO PASADOR CAMBIANDO 40 MM",
        "precio": 28000
    },
    "444134007": {
        "nombre": "CINTO HEBILLA NEGRA",
        "precio": 28600
    },
    "444134008": {
        "nombre": "CINTO LITRE ARRUGADO 40MM",
        "precio": 34500
    },
    "444134009": {
        "nombre": "CINTO CAVEN GRABADO 40MM",
        "precio": 29500
    },
    "444134010": {
        "nombre": "CINTO ARRAYAN COMBINADO 35MM",
        "precio": 26500
    },
    "444134011": {
        "nombre": "CINTO ALAMO 40MM",
        "precio": 34500
    },
    "444134012": {
        "nombre": "CINTO MOLLE 40MM",
        "precio": 34500
    },
    "444145000": {
        "nombre": "CINTO COIHUE LISO 40 ENGRASADO",
        "precio": 37500
    },
    "444145001": {
        "nombre": "CINTO ÑIRE BORDADO 35 SUELA",
        "precio": 46000
    },
    "444145002": {
        "nombre": "CINTO ROBLE GRABADO 35 SUELA",
        "precio": 900
    },
    "444145003": {
        "nombre": "CINTO CIPRES LISO 30 SUELA",
        "precio": 27500
    },
    "444145006": {
        "nombre": "CINTO FRESNO 40 SUELA (GRABADO)",
        "precio": 890
    },
    "444145007": {
        "nombre": "CINTO CEIBO 40 SUELA (CON PESPUNTE)",
        "precio": 1250
    },
    "444145008": {
        "nombre": "CINTO CALDÉN 35 SUELA",
        "precio": 35000
    },
    "444145009": {
        "nombre": "CINTO ALGARROBO BORDADO 35 SUELA",
        "precio": 790
    },
    "444145010": {
        "nombre": "CINTO CEDRO 35MM SUELA",
        "precio": 790
    },
    "444154000": {
        "nombre": "CINTO ACACIA SUELA FULONADA",
        "precio": 1240
    },
    "444173000": {
        "nombre": "CINTO CALAMUCHITA 35MM",
        "precio": 1470
    },
    "444533000": {
        "nombre": "CINTO ELASTIZADO BAMBU 35MM",
        "precio": 5890
    },
<<<<<<< HEAD
    "441106009": {
        "nombre": "CINTO GALÓN SAUCE 35MM",
        "precio": 26500
=======
    "482421134": {
        "nombre": "MORRAL GUAYATA CUERO VACUNO",
        "precio": 3670
    },
    "482421136": {
        "nombre": "MORRAL CHARATA DESCARNE",
        "precio": 2145
    },
    "880134000": {
        "nombre": "BILLETERA PUNA",
        "precio": 49500
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "444145004": {
        "nombre": "CINTO TAPIAL H. 40 CUERO",
        "precio": 29500
    },
    "444145005": {
        "nombre": "CINTO CAVEN SUELA",
        "precio": 29500
    },
<<<<<<< HEAD
    "445134100": {
        "nombre": "LLAVERO PAMPERO PACK X 6",
        "precio": 3710
    },
    "445134101": {
        "nombre": "LLAVERO LORETO PACK X 6",
        "precio": 3710
    },
    "445134102": {
        "nombre": "LLAVERO TARTAGAL C MOSQUETON PACK X 6",
        "precio": 3710
    },
    "471134000": {
        "nombre": "TERMERA OLMOS",
        "precio": 155000
    },
    "471154000": {
        "nombre": "TERMERA CABRERA GAMUZON",
        "precio": 2620
    },
    "471154001": {
        "nombre": "TERMERA CHAMPAQUI",
        "precio": 94800
    },
    "472134100": {
        "nombre": "PORTANAIPES",
        "precio": 4590
    },
    "478134100": {
        "nombre": "MATE PAMPERO BOCA ANCHA",
        "precio": 43500
    },
    "478134101": {
        "nombre": "MATE PAMPERO BOCA CHICA",
        "precio": 35500
    },
    "478134102": {
        "nombre": "JUEGO PARA ASADA PAMPERO CUERO",
        "precio": 1980
    },
    "478134103": {
        "nombre": "MATE CHAMPAQUÍ TRES PATAS",
        "precio": 40000
    },
    "478163100": {
        "nombre": "BOMBILLA PAMPERO",
        "precio": 12500
    },
    "480134000": {
        "nombre": "BILLETERA ALERCE H.COMB.LONA",
        "precio": 21900
    },
    "480141134": {
        "nombre": "BILLETERA CAUQUEN C/SOLAPA",
        "precio": 335
    },
    "480154000": {
        "nombre": "BILLETERA MISTOL H.GAMUZON",
        "precio": 2400
    },
    "481115100": {
        "nombre": "BILLETERA ROJAS H VAQUETA PACK X 12",
        "precio": 835
    },
    "481116000": {
        "nombre": "BOLSO CAIMAN LONA",
        "precio": 6950
    },
    "481134101": {
        "nombre": "BILLETERA ROJAS H FLOTTER",
        "precio": 39000
    },
    "481134103": {
        "nombre": "BILLETERA ROJAS CON VOLANTE",
        "precio": 960
    },
    "481134104": {
        "nombre": "MORRAL ACASSUSO",
        "precio": 101000
    },
    "481331116": {
        "nombre": "BOLSO YABIRU LONA GDE",
        "precio": 87400
    },
    "481331144": {
        "nombre": "BOLSO CORMORAN CORDURA PLEG.",
        "precio": 29900
    },
    "481331146": {
        "nombre": "BOLSO CORMORAN PLEGABLE C.SEMITERM.",
        "precio": 154000
    },
    "481332146": {
        "nombre": "BOLSO BIGUA C.SEMITERMINADO",
        "precio": 38870
    },
    "482116001": {
        "nombre": "MOCHILA HORNERO LONA",
        "precio": 3300
    },
    "482116003": {
        "nombre": "BOLSO MARINERO",
        "precio": 23920
    },
    "482116004": {
        "nombre": "BOLSO ARIEL ( CILINDRO)",
        "precio": 137800
    },
    "482116005": {
        "nombre": "MORRAL POTRERILLOS",
        "precio": 8280
    },
    "482157002": {
        "nombre": "MOCHILA HORNERO RIPSTOP",
        "precio": 1130
    },
    "489011144": {
        "nombre": "NESESSAIRE PICABUEY CORDURA CHICO",
        "precio": 1190
    },
    "489116004": {
        "nombre": "NECESSAIRE PICABUEY LONA CHICO",
        "precio": 33000
    },
    "489116005": {
        "nombre": "NECESSAIRE PICABUEY LONA GRANDE",
        "precio": 39000
    },
    "489116006": {
        "nombre": "NECESSAIRE AMAPOLA",
        "precio": 24900
    },
    "489134001": {
        "nombre": "PORTAFOLIO MACA C.SEMITERMINADO",
        "precio": 1093
    },
    "489144000": {
        "nombre": "NESESSAIRE PICABUEY CORDURA.CHICO",
        "precio": 421
    },
    "489144003": {
        "nombre": "NESESSAIRE PICABUEY CORDURA GDE.",
        "precio": 635
    },
    "489144004": {
        "nombre": "NECESSAIRE PICABUEY CORDURA GDE",
        "precio": 1780
    },
    "489911116": {
        "nombre": "PORTAFOLIO MACA LONA",
        "precio": 778
    },
    "482421134": {
        "nombre": "MORRAL GUAYATA CUERO VACUNO",
        "precio": 3670
    },
    "482421136": {
        "nombre": "MORRAL CHARATA DESCARNE",
        "precio": 2145
    },
    "883134000": {
        "nombre": "RIÑONERA GUEMBÉ",
        "precio": 730
    },
    "889116001": {
        "nombre": "NECESSAIRE PICABUEY CAMUFLADO CHICO",
        "precio": 815
    },
    "889134100": {
        "nombre": "PORTALENTES RODEO CUERPO PACK X6",
        "precio": 265
    },
    "889134101": {
        "nombre": "LLAVERO NUEVO",
        "precio": 3710
    },
    "889134102": {
        "nombre": "NECESSAIRE CUERO PILCOMAYO",
        "precio": 78500
    },
    "889134103": {
        "nombre": "NECESSAIRE BURGOS",
        "precio": 109500
    },
    "889542000": {
        "nombre": "NESESSAIRE PICABUEY JARCKARD GRANDE",
        "precio": 1800
    },
    "889542001": {
        "nombre": "NESESSAIRE PICABUEY JARCKARD CHICO",
        "precio": 1610
    },
    "880134000": {
        "nombre": "BILLETERA PUNA",
        "precio": 49500
    },
=======
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "880134001": {
        "nombre": "BILLETERA YACANTO",
        "precio": 5180
    },
    "880145101": {
        "nombre": "FICHERO JAZMIN M. ANILINA",
        "precio": 31300
    },
    "880154000": {
        "nombre": "FICHERO ARAUCARIA M.GAMUZON",
        "precio": 9200
    },
    "881116050": {
        "nombre": "SOBRE MILAGROS",
        "precio": 6720
    },
    "881116051": {
        "nombre": "NECESEAIRE MILAGROS",
        "precio": 5400
    },
    "881134000": {
        "nombre": "CARTERA PILCOMAYO CUERO NAPA",
        "precio": 1690
    },
    "881134001": {
        "nombre": "CARTERA ANTARES CUERO NAPA",
        "precio": 1810
    },
    "881134007": {
        "nombre": "CARTERA CLAVELINA CUERO BLANDA",
        "precio": 1810
    },
    "881134008": {
        "nombre": "CARTERA CAMPÁNULA (VERSION MOLINO)",
        "precio": 2220
    },
    "881134010": {
        "nombre": "MALETÍN PORTA COMPUTADORA ANALÍA",
        "precio": 56120
    },
    "881134017": {
        "nombre": "BOLSO GONNET",
        "precio": 11520
    },
    "881134102": {
        "nombre": "MONEDERO RODEO CUERO PACK X6",
        "precio": 800
    },
<<<<<<< HEAD
    "889134123": {
        "nombre": "NECESAIRE MALVA",
        "precio": 68800
    },
=======
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "881134103": {
        "nombre": "MONEDERO RODEO CHICO PACK X6",
        "precio": 800
    },
    "881134104": {
        "nombre": "MONEDERO ROJAS TRIANGULO CUERO PACK X6",
        "precio": 800
    },
    "881134105": {
        "nombre": "ORGANIZADOR ITATI M CUERO",
        "precio": 47500
    },
    "881134106": {
        "nombre": "BILLETERA ROSARIO M CUERO COMB",
        "precio": 38900
    },
    "881134107": {
        "nombre": "FICHERO CARMELA",
        "precio": 72500
    },
    "882101000": {
        "nombre": "TOTE AMAPOLA",
        "precio": 93700
    },
    "882106003": {
        "nombre": "CARTERA LA ESTANCIA - CHICA",
        "precio": 63000
    },
    "882106004": {
        "nombre": "CARTERA LA ESTANCIA - MEDIANA",
        "precio": 96000
    },
    "882106005": {
        "nombre": "TOTE LA ESTANCIA",
        "precio": 96000
    },
    "882106007": {
        "nombre": "MINI BANDOLERA MONTE HERMOSO",
        "precio": 49000
    },
    "882106009": {
        "nombre": "MOCHILA MONTE HERMOSO",
        "precio": 112500
    },
    "882106008": {
        "nombre": "BANDOLERA MONTE HERMOSO",
        "precio": 57500
    },
    "882106010": {
        "nombre": "BOLSO MONTE HERMOSO",
        "precio": 114000
    },
    "882106011": {
        "nombre": "BANDOLERA PEHUEN-CÓ",
        "precio": 69500
    },
    "882106015": {
        "nombre": "CARTERA LAS DUNAS",
        "precio": 85000
    },
    "882106016": {
        "nombre": "TOTE LAS DUNAS",
        "precio": 99000
    },
    "882109000": {
        "nombre": "MOCHILA CALÉNDULA MATELASEADA",
        "precio": 2010
    },
    "882111154": {
        "nombre": "CARTERA GOLONDRINA GAMUZON",
        "precio": 5150
    },
    "882116004": {
        "nombre": "BOLSO IBIRAPITÁ PANAMA GASTADO",
        "precio": 893
    },
    "882116007": {
        "nombre": "MOCHILA HORNERO RAYAS",
        "precio": 1835
    },
    "882116008": {
        "nombre": "MOCHILA HORNERO CAMUFLADA",
        "precio": 19000
    },
    "882116009": {
        "nombre": "MOCHILA HORNERO ESTAMPADA",
        "precio": 3600
    },
    "882116010": {
        "nombre": "CARTERA BALDECITO",
        "precio": 4780
    },
    "882116012": {
        "nombre": "MOCHILA MOQUEHUE (LONGCHAMPS)",
        "precio": 19000
    },
    "882116013": {
        "nombre": "MOCHILA REGIMIENTO",
        "precio": 172500
    },
    "882106012": {
        "nombre": "MOCHILA PEHUEN-CÓ",
        "precio": 107000
    },
    "882106013": {
        "nombre": "BOLSO PEHUEN-CÓ",
        "precio": 96000
    },
    "882116014": {
        "nombre": "TOTE PLAYERO DEL MAR",
        "precio": 22310
    },
    "882116015": {
        "nombre": "CARTERA MILAGROS",
        "precio": 14490
    },
    "882116103": {
        "nombre": "TOTE ALIANZA LONA MATELASEADO",
        "precio": 48760
    },
    "882134001": {
        "nombre": "CARTERA ROSARIO CUERO MAGIC",
        "precio": 1600
    },
    "882134004": {
        "nombre": "CARTERA ARROYO CUERO NAPA",
        "precio": 1650
    },
    "882134005": {
        "nombre": "MOCHILA PEHUANIA CUERO NAPA",
        "precio": 1560
    },
    "882134008": {
        "nombre": "CARTERA  MORON (CHICA DE COLGAR NAPA)",
        "precio": 2515
    },
    "882134009": {
        "nombre": "MOCHILA CHARATA CUERO",
        "precio": 16330
    },
    "882134010": {
        "nombre": "CARTERA SAUZALITO -CUERPO COMBINADO Y COLOCADO TORCIDO",
        "precio": 1608
    },
    "882134011": {
        "nombre": "CARTERA CARDO CUERO CON TACHAS",
        "precio": 54900
    },
    "882134013": {
        "nombre": "CARTERA LAVALLE CUERO",
        "precio": 4230
    },
    "882134014": {
        "nombre": "CARTERA FRUNCIDA CLARA (PK)",
        "precio": 3960
    },
    "882134015": {
        "nombre": "CATERA COMBINADA TIPO RECREO",
        "precio": 3070
    },
    "882134018": {
        "nombre": "CARTERA ROMERO",
        "precio": 4830
    },
    "882134019": {
        "nombre": "CARTERA LOS HORNOS",
        "precio": 105800
    },
    "882116104": {
        "nombre": "TOTE ANTONIA",
        "precio": 82600
    },
    "882116105": {
        "nombre": "TOTE AMALIA",
        "precio": 85800
    },
    "882134020": {
        "nombre": "CARTERA RINGUELET",
        "precio": 115000
    },
    "882134021": {
        "nombre": "CARTERA TOLOSA",
        "precio": 7120
    },
    "882134022": {
        "nombre": "MOCHILA SAN CARLOS",
        "precio": 9120
    },
    "882134023": {
        "nombre": "BOLSO MOQUEHUE FLOTER",
        "precio": 15720
    },
    "882134024": {
        "nombre": "CARTERA BOLSON FLOTER",
        "precio": 127000
    },
    "882134025": {
        "nombre": "MOCHILA FOGON FLOTER",
        "precio": 12820
    },
    "882134026": {
        "nombre": "MOCHILA MARISA",
        "precio": 127700
    },
    "882134027": {
        "nombre": "CARTERA VERA",
        "precio": 89000
    },
    "882134028": {
        "nombre": "CARTERA CAMILA",
        "precio": 57300
    },
    "882134029": {
        "nombre": "MOCHILA FOGON COMBINADA",
        "precio": 19000
    },
    "882134030": {
        "nombre": "MINI MORRAL MARGARITA",
        "precio": 30400
    },
    "882134101": {
        "nombre": "CARTERA SAUCE CUERO COMB",
        "precio": 2020
    },
    "882134103": {
        "nombre": "CARTERA CHAJARI C BROCHE CUERO",
        "precio": 1622
    },
    "882134104": {
        "nombre": "CARTERA VERA GRANDE",
        "precio": 91800
    },
    "882134031": {
        "nombre": "CARTERA CLARA",
        "precio": 19680
    },
    "882134032": {
        "nombre": "CARTERA BERLÍN",
        "precio": 89800
    },
    "882134105": {
        "nombre": "CARTERA JAZMIN",
        "precio": 91800
    },
    "882134106": {
        "nombre": "BOLSO DESCANSO",
        "precio": 17280
    },
    "882134107": {
        "nombre": "BOLSO CRIOLLO",
        "precio": 78200
    },
    "882134108": {
        "nombre": "CARTERA FLORINDA",
        "precio": 137100
    },
    "882134031": {
        "nombre": "CARTERA CLARA",
        "precio": 19680
    },
    "882134032": {
        "nombre": "CARTERA BERLÍN",
        "precio": 89800
    },
    "882134109": {
        "nombre": "BANDOLERA ALCORTA MATELASEADA",
        "precio": 80300
    },
    "882134110": {
        "nombre": "TOTE ALIANZA MATELASEADO",
        "precio": 60950
    },
    "882134111": {
        "nombre": "MOCHILA ARECO GAMUZADA",
        "precio": 90900
    },
    "882134118": {
        "nombre": "TOTE SILVESTRE",
        "precio": 132800
    },
    "882134119": {
        "nombre": "TOTE SILVESTRE CHICO",
        "precio": 113900
    },
    "882134120": {
        "nombre": "BANDOLERA MANZANILLA",
        "precio": 41500
    },
    "882134121": {
        "nombre": "BANDOLERA VIOLETA",
        "precio": 57300
    },
    "882134122": {
        "nombre": "MORRAL PRADO",
        "precio": 95500
    },
    "882134123": {
        "nombre": "MOCHILA CARMEN",
        "precio": 155700
    },
    "882134124": {
        "nombre": "TOTE AMAPOLA CUERO",
        "precio": 158700
    },
    "882134126": {
        "nombre": "MINI MORRAL CUNCO",
        "precio": 66700
    },
    "882134125": {
        "nombre": "MORRAL NILQUE",
        "precio": 132300
    },
    "882142000": {
        "nombre": "TOTE CARILÓ",
        "precio": 55000
    },
    "882144000": {
        "nombre": "MOCHILA HORNERITO CORDURA",
        "precio": 17280
    },
    "882144001": {
        "nombre": "MOCHILA HORNERO CORDURA",
        "precio": 1375
    },
    "882154001": {
        "nombre": "MORRAL NUEVO GAMUZA",
        "precio": 98700
    },
    "882154100": {
        "nombre": "CARTERA MAIPU GAMUZON",
        "precio": 1415
    },
    "882171000": {
        "nombre": "CARTERA ARPILLERA",
        "precio": 2500
    },
    "882171001": {
        "nombre": "CARTERA MALVON MIX YUTE",
        "precio": 1975
    },
<<<<<<< HEAD
    "844134013": {
        "nombre": "CINTO CANELO FLOTTER 30MM",
        "precio": 29900
=======
    "883134000": {
        "nombre": "RIÑONERA GUEMBÉ",
        "precio": 730
    },
    "889116001": {
        "nombre": "NECESSAIRE PICABUEY CAMUFLADO CHICO",
        "precio": 815
    },
    "889134100": {
        "nombre": "PORTALENTES RODEO CUERPO PACK X6",
        "precio": 265
    },
    "889134101": {
        "nombre": "LLAVERO NUEVO",
        "precio": 3710
    },
    "889134102": {
        "nombre": "NECESSAIRE CUERO PILCOMAYO",
        "precio": 78500
    },
    "889542000": {
        "nombre": "NESESSAIRE PICABUEY JARCKARD GRANDE",
        "precio": 1800
    },
    "889542001": {
        "nombre": "NESESSAIRE PICABUEY JARCKARD CHICO",
        "precio": 1610
    },
    "844130000": {
        "nombre": "CINTO MAITEN LISO 40 C.CRUDO",
        "precio": 1090
    },
    "844130001": {
        "nombre": "CINTO YATAY BORD.25 C.CRUDO",
        "precio": 1010
    },
    "889134103": {
        "nombre": "NECESSAIRE BURGOS",
        "precio": 109500
    },
    "889134123": {
        "nombre": "NECESAIRE MALVA",
        "precio": 68800
    },
    "844134001": {
        "nombre": "CINTO JACARANDÁ CON OJALILLOS 40MM",
        "precio": 770
    },
    "844134002": {
        "nombre": "CINTO LAUREL 15MM",
        "precio": 3500
    },
    "844134003": {
        "nombre": "FAJA LENGA 40MM",
        "precio": 20000
    },
    "844134005": {
        "nombre": "CINTO SUELA CALA 25MM",
        "precio": 1640
    },
    "844134006": {
        "nombre": "CINTO SUELA PARAISO 35MM",
        "precio": 25800
    },
    "844134000": {
        "nombre": "CINTO YATAY BORD.ROMBO 25",
        "precio": 35500
    },
    "844134007": {
        "nombre": "RIÑONERA DIENTE DE LEÓN",
        "precio": 11270
    },
    "844134008": {
        "nombre": "CINTO GALA",
        "precio": 35900
    },
    "844134009": {
        "nombre": "FAJA CON RECORTE Y TACHAS",
        "precio": 59300
    },
    "844134010": {
        "nombre": "CINTO 15 MM",
        "precio": 19500
    },
    "844134013": {
        "nombre": "CINTO CANELO FLOTTER 30MM",
        "precio": 29900
    },
    "844134015": {
        "nombre": "CINTO JAZMIN 30MM",
        "precio": 21000
    },
    "844145000": {
        "nombre": "CINTO MAITEN LISO 40 SUELA",
        "precio": 28800
    },
    "844145001": {
        "nombre": "CINTO ACACIA M.35 SUELA",
        "precio": 3720
    },
    "844145002": {
        "nombre": "CINTO SUELA ALERCE 40MM",
        "precio": 26000
    },
    "844145004": {
        "nombre": "CINTO SANTA RITA 40 SUELA",
        "precio": 640
    },
    "844145006": {
        "nombre": "CINTO GARCÍA BICOLOR 40 SUELA",
        "precio": 660
    },
    "845134100": {
        "nombre": "LLAVERO ROSARIO M TRENZA PACK X 6",
        "precio": 3710
    },
    "844106000": {
        "nombre": "CINTO ARRAYAN M.35 SOGA/SUELA",
        "precio": 21600
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "844134015": {
        "nombre": "CINTO JAZMIN 30MM",
        "precio": 21000
    },
    "844145000": {
        "nombre": "CINTO MAITEN LISO 40 SUELA",
        "precio": 28800
    },
<<<<<<< HEAD
    "844145004": {
        "nombre": "CINTO SANTA RITA 40 SUELA",
        "precio": 640
    },
    "844145006": {
        "nombre": "CINTO GARCÍA BICOLOR 40 SUELA",
        "precio": 660
=======
    "U00173507": {
        "nombre": "CANDADO PAMPERO",
        "precio": 10500
    },
    "944106000": {
        "nombre": "CINTO LAPACHILLO LISO 30 SOGA",
        "precio": 8990
    },
    "944145000": {
        "nombre": "CINTO CHURQUI BORD.25 SUELA",
        "precio": 18000
    },
    "944145001": {
        "nombre": "CINTO QUEBRACHILLO 30 SUELA",
        "precio": 9500
    },
    "982116000": {
        "nombre": "MOCHILA HORNERITO RAYAS",
        "precio": 1290
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "845134100": {
        "nombre": "LLAVERO ROSARIO M TRENZA PACK X 6",
        "precio": 3710
    },
    "844130000": {
        "nombre": "CINTO MAITEN LISO 40 C.CRUDO",
        "precio": 1090
    },
<<<<<<< HEAD
    "844130001": {
        "nombre": "CINTO YATAY BORD.25 C.CRUDO",
        "precio": 1010
    },
    "U45173175": {
        "nombre": "INICIADOR DE FUEGO COPAHUE",
        "precio": 109000
    },
    "U06173191": {
        "nombre": "KIT FLOR DE AGUAPÉ",
        "precio": 28500
    },
    "U06173100": {
        "nombre": "AROMATIZANTE VERBENA Y TILO 500ML",
        "precio": 25000
    },
    "U06173101": {
        "nombre": "AROMATIZANTES VERBENA Y TILO 250ML",
        "precio": 17500
    },
    "U06173102": {
        "nombre": "AROMATIZANTE VERBENA Y TILO 100ML",
        "precio": 14000
    },
    "U06173105": {
        "nombre": "AROMATIZANTE VERBENA Y TILO 5000ML",
        "precio": 144000
    },
    "U06173113": {
        "nombre": "DIFUSOR DE VARILLAS VERBENA Y TILO 200ML",
        "precio": 37500
    },
    "U06173114": {
        "nombre": "DIFUSOR DE VARILLAS VERBENA Y TILO 100ML",
        "precio": 31500
    },
    "U06173130": {
        "nombre": "ESENCIA VERBENA Y TILO",
        "precio": 23500
    },
    "U06173155": {
        "nombre": "DIFUSOR PARA AUTOMOVIL VERBENA Y TILO",
        "precio": 17500
    },
    "U06173158": {
        "nombre": "AROMATIZANTE TILO Y VERBENA 30ML",
        "precio": 7500
    },
    "U06173163": {
        "nombre": "AROMATIZANTE MADERA DE QUEBRACHO 500ML",
        "precio": 19500
    },
    "U06173164": {
        "nombre": "AROMATIZANTE MADERA DE QUEBRACHO 250ML",
        "precio": 14500
    },
    "U06173165": {
        "nombre": "AROMATIZANTE MADERA DE QUEBRACHO 100ML",
        "precio": 11500
    },
    "U06173168": {
        "nombre": "DIFUSOR DE VARILLA MADERA DE QUEBRACHO 200ML",
        "precio": 29000
    },
    "U06173169": {
        "nombre": "DIFUSOR DE VARILLAS MADERA DE QUEBRACHO 100ML",
        "precio": 26000
    },
    "U06173171": {
        "nombre": "ESENCIA MADERA DE QUEBRACHO",
        "precio": 18000
    },
    "U06173172": {
        "nombre": "DIFUSOR PARA AUTOMOVIL MADERA DE QUEBRACHO",
        "precio": 14500
    },
    "U06173174": {
        "nombre": "AROMATIZANTE MADERA DE QUEBRACHO 30ML",
        "precio": 6500
    },
    "U06173181": {
        "nombre": "REPUESTO PARA DIFUSOR AUTOMOVIL VERBENA Y TILO 20 ML",
        "precio": 15500
    },
    "U06173182": {
        "nombre": "REPUESTO PARA DIFUSOR AUTOMOVIL QUEBRACHO 20 ML",
        "precio": 13000
    },
    "U45121014": {
        "nombre": "BOLSO ASUNCIÓN",
        "precio": 99000
    },
    "U45121000": {
        "nombre": "BOLSO CHAJARÍ",
        "precio": 94500
    },
    "U45173132": {
        "nombre": "BOMBILLA CINCELADA",
        "precio": 11500
    },
    "U45173162": {
        "nombre": "MATE CHALTEN",
        "precio": 18500
    },
    "U45173163": {
        "nombre": "JUEGO DE TRINCHAR",
        "precio": 138000
    },
    "U45121001": {
        "nombre": "MOCHILA MOCONÁ",
        "precio": 82000
    },
    "U45121002": {
        "nombre": "MOCHILA IGUAZÚ",
        "precio": 127500
    },
    "U45121003": {
        "nombre": "MOCHILA CORRIENTES",
        "precio": 104500
    },
    "U45121004": {
        "nombre": "MOCHILA CALAMUCHITA",
        "precio": 135000
    },
    "U45121005": {
        "nombre": "COOLER USHUAIA",
        "precio": 119500
    },
    "U45121006": {
        "nombre": "BOLSO PUNTA TOMBO",
        "precio": 76000
    },
    "U45121007": {
        "nombre": "BOLSO MARINERO 30L",
        "precio": 52500
    },
    "U45121008": {
        "nombre": "BOLSO MARINERO 20L",
        "precio": 44500
    },
    "U45121009": {
        "nombre": "BOLSO MARINERO 10L",
        "precio": 35500
    },
    "U45121013": {
        "nombre": "NECESSAIRE ITATÍ",
        "precio": 37000
    },
    "U44121000": {
        "nombre": "RIÑONERA LAS GRUTAS",
        "precio": 19500
    },
    "U31173000": {
        "nombre": "CASCO DE SEGURIDAD LANÍN",
        "precio": 14500
    },
    "U31173001": {
        "nombre": "MENTONERA CORDILLERA",
        "precio": 3500
    },
    "U31173002": {
        "nombre": "MASCARA DE SOLDAR TALAMPAYA",
        "precio": 62000
    },
    "U32173000": {
        "nombre": "ANTEOJO DE SEGURIDAD CHIMANGO",
        "precio": 3000
    },
    "U32173001": {
        "nombre": "ANTEOJO DE SEGURIDAD CÓNDOR",
        "precio": 3000
    },
    "U33173000": {
        "nombre": "TAPONES AUDITIVOS SIERRA",
        "precio": 500
    },
    "U33173001": {
        "nombre": "PROTECTOR AUDITIVO BARITÚ",
        "precio": 10500
    },
    "U33173002": {
        "nombre": "TAPONES AUDITIVOS VALLE",
        "precio": 1000
    },
    "U33173003": {
        "nombre": "PROTECTOR AUDITIVO ALERCES",
        "precio": 13000
    },
    "U33173004": {
        "nombre": "PROTECTOR AUDITIVO PACÍFICO",
        "precio": 22000
    },
    "U35173000": {
        "nombre": "MASCARILLA RESPIRABLE MENDOZA",
        "precio": 1500
    },
    "U35173001": {
        "nombre": "MASCARILLA RESPIRABLE MENDOZA CON VALVULA",
        "precio": 2000
    },
    "U41160000": {
        "nombre": "AUSTRALIANO CLÁSICO",
        "precio": 139000
    },
    "U41160001": {
        "nombre": "AUSTRALIANO CAZA Y PESCA",
        "precio": 145000
    },
    "U41171004": {
        "nombre": "AUSTRALIANO PALMA VERDE",
        "precio": 114000
    },
    "U41171005": {
        "nombre": "AUSTRALIANO SAO",
        "precio": 77000
    },
    "841173003": {
        "nombre": "SOMBRERO CARNADAY",
        "precio": 56500
    },
    "U43173001": {
        "nombre": "SOMBRERO TILIA",
        "precio": 56500
    },
    "U43173002": {
        "nombre": "SOMBRERO JUNCO",
        "precio": 49000
    },
    "113109001": {
        "nombre": "CAMPERA BASICA TRK. RQL",
        "precio": 64700
    },
    "123410131": {
        "nombre": "BOTIN PATRIO CUERO FLOR C/P SUELA CAUCHO",
        "precio": 99000
    },
    "124310131": {
        "nombre": "BOTA BAQUEANA FULL UP S/P SUELA CAUCHO",
        "precio": 180500
    },
    "124311131": {
        "nombre": "BOTA PETRO CUERO FLOR C/P SUELA CAUCHO",
        "precio": 169500
    },
    "124412131": {
        "nombre": "BOTIN BAQUEANO FULL UP S/P SUELA CAUCHO",
        "precio": 114000
    },
    "113214110": {
        "nombre": "CAMPERA PEHUEN CON CANELON",
        "precio": 81300
    },
    "121411134": {
        "nombre": "BOTIN PATRIO BLANCO CUERO FLOR C/P SUELA CAUCHO",
        "precio": 101000
    },
    "121721131": {
        "nombre": "ZAPATO PATRIO CUERO FLOR C/P SUELA CAUCHO",
        "precio": 96500
    },
    "121932132": {
        "nombre": "BORCEGUI TACTICO  PU S/P",
        "precio": 126500
    },
    "921114000": {
        "nombre": "BOTA DESCARNE CREPPE",
        "precio": 85500
    },
    "U21114000": {
        "nombre": "BOTA DESCARNE CREPPE",
        "precio": 114000
    },
    "U24131000": {
        "nombre": "PANTUFLA CUERO",
        "precio": 27000
    },
    "U24131001": {
        "nombre": "PANTUFLA CUERO CORDERITO",
        "precio": 36500
    },
    "22111605V": {
        "nombre": "ALPARGATA  SIMIL YUTE PANAMA",
        "precio": 37500
=======
    "U44134000": {
        "nombre": "CINTO TACHAS",
        "precio": 35700
    },
    "U44122002": {
        "nombre": "CINTO FRESNO GALÓN 35MM",
        "precio": 21000
    },
    "U82106012": {
        "nombre": "RIÑONERA PEHUEN-CÓ",
        "precio": 89000
    },
    "U82106013": {
        "nombre": "RIÑONERA MONTE HERMOSO",
        "precio": 89000
    },
    "441106010": {
        "nombre": "CINTO TIMBÓ",
        "precio": 23000
    },
    "844134016": {
        "nombre": "CINTO PAMPA",
        "precio": 24000
    },
    "844134017": {
        "nombre": "CINTO HERRADURA 30MM",
        "precio": 26500
    },
    "844134018": {
        "nombre": "CINTO TILO 40MM",
        "precio": 27000
    },
    "844134019": {
        "nombre": "CINTO MALVA",
        "precio": 27000
    },
    "U80134001": {
        "nombre": "BILLETERA CON CIERRE",
        "precio": 52500
    },
    "U80134002": {
        "nombre": "BILLETERA OLIVA",
        "precio": 39000
    },
    "U80134003": {
        "nombre": "TARJETERO OLMO",
        "precio": 25500
    },
    "U81101000": {
        "nombre": "BOLSO COLSA",
        "precio": 195500
    },
    "U81106000": {
        "nombre": "NECESSAIRE PATAGONIA",
        "precio": 43000
    },
    "U82106000": {
        "nombre": "MOCHILA EZEIZA",
        "precio": 116000
    },
    "U82106001": {
        "nombre": "MOCHILA MAR DEL PLATA",
        "precio": 135500
    },
    "U82106002": {
        "nombre": "BOLSO DE VIAJE PATAGONIA",
        "precio": 135500
    },
    "U82106003": {
        "nombre": "MOCHILA PATAGONIA",
        "precio": 125000
    },
    "U82106004": {
        "nombre": "VALIJA PATAGONIA CHICA",
        "precio": 217000
    },
    "U82106005": {
        "nombre": "VALIJA PATAGONIA GRANDE",
        "precio": 247000
    },
    "U82116000": {
        "nombre": "RIÑONERA NARANJOS",
        "precio": 42800
    },
    "U82116001": {
        "nombre": "TERMERA ARENA LONA",
        "precio": 112500
    },
    "U82106006": {
        "nombre": "BOLSO DE MANO PATAGONIA",
        "precio": 74000
    },
    "U82116002": {
        "nombre": "MORRAL ARIAS UNISEX",
        "precio": 32000
    },
    "U82116004": {
        "nombre": "MORRAL QUILA",
        "precio": 130000
    },
    "U82134000": {
        "nombre": "TERMERA ARENA GAMUZON",
        "precio": 158700
    },
    "U82134002": {
        "nombre": "MOCHILA CAUCE",
        "precio": 35500
    },
    "U82157000": {
        "nombre": "RIÑONERA HUELLA",
        "precio": 16500
    },
    "U82157001": {
        "nombre": "MOCHILA TRAVESÍA | PLEGABLE",
        "precio": 64000
    },
    "U82157002": {
        "nombre": "MOCHILA RODADA",
        "precio": 199500
    },
    "U89134000": {
        "nombre": "FUNDA PORTA NOTEOOK",
        "precio": 19550
    },
    "U89134001": {
        "nombre": "RIñONERA PALACIO",
        "precio": 98900
    },
    "444134014": {
        "nombre": "CINTO QUEBRACHO",
        "precio": 37500
    },
    "844134021": {
        "nombre": "CINTO PENSAMIENTO",
        "precio": 35500
    },
    "880106000": {
        "nombre": "FICHERO PEHUEN-CÓ",
        "precio": 67000
    },
    "U80106000": {
        "nombre": "BILLETERA MONTE HERMOSO",
        "precio": 45000
    },
    "U82106014": {
        "nombre": "MOCHILA MONTE HERMOSO",
        "precio": 159000
    },
    "U82106016": {
        "nombre": "MOCHILA LAS TONINAS",
        "precio": 139000
    },
    "U82157003": {
        "nombre": "BOLSO RUTA | PLEGABLE",
        "precio": 109000
    },
    "U82157004": {
        "nombre": "BOLSO CRUCE",
        "precio": 77000
    },
    "881122000": {
        "nombre": "NECESER FEBO",
        "precio": 33000
    },
    "478134108": {
        "nombre": "MATE CALABAZA NATURAL",
        "precio": 39500
    },
    "881134112": {
        "nombre": "BILLETERA PAMPA",
        "precio": 62000
    },
    "882122000": {
        "nombre": "CARTERA FEBO",
        "precio": 66500
    },
    "882122001": {
        "nombre": "TOTE TANDIL",
        "precio": 112500
    },
    "882122002": {
        "nombre": "BOLSO BALCARCE",
        "precio": 147000
    },
    "882134128": {
        "nombre": "BANDOLERA TIENTO",
        "precio": 89000
    },
    "444134013": {
        "nombre": "CINTO RETAMO",
        "precio": 34500
    },
    "882116106": {
        "nombre": "BANDOLERA VALLE AZUL",
        "precio": 70000
    },
    "882116107": {
        "nombre": "CARTERA CRUZ DEL SUR",
        "precio": 86500
    },
    "U82116005": {
        "nombre": "NECESER SAN BENITO",
        "precio": 36500
    },
    "882134129": {
        "nombre": "CARTERA TIENTO",
        "precio": 149000
    },
    "U45134011": {
        "nombre": "LLAVERO TIENTO",
        "precio": 9500
    },
    "U82134004": {
        "nombre": "MATERA NOGAL",
        "precio": 89000
    },
    "944122004": {
        "nombre": "CINTO FRESNO INFANTIL",
        "precio": 21000
    },
    "U00174000": {
        "nombre": "BOMBILLA ALPACA",
        "precio": 40500
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "22111905V": {
        "nombre": "ALPARGATA SIMIL YUTE CARPINCHO",
        "precio": 37500
    },
    "22121604V": {
        "nombre": "ALPARGATA SIMIL YUTE ACORDONADA",
        "precio": 23500
    },
    "223116050": {
        "nombre": "ALPARGATA SIMIL YUTE LISA",
        "precio": 27500
    },
    "223116051": {
        "nombre": "ALPARGATA SIMIL YUTE FANTASIA",
        "precio": 30000
    },
    "22121304V": {
        "nombre": "ALPARGATA GOMA EVA REFORZADA ADULTO",
        "precio": 23000
    },
    "22113104V": {
        "nombre": "ALPARGATA SIMIL YUTE GAMUZA NATURAL",
        "precio": 58500
    },
    "424122000": {
        "nombre": "ALPARGATA LONA STONE FORRADA",
        "precio": 39500
    },
    "924116200": {
        "nombre": "ALPARGATA SIMIL YUTE INFANTIL LISA",
        "precio": 19500
    },
    "424122001": {
        "nombre": "ZAPATILLA QUIMILI",
        "precio": 75000
    },
    "U21106000": {
        "nombre": "ALPARGATA INYECTADA GAMUZA CON CORDERITO",
        "precio": 43000
    },
<<<<<<< HEAD
    "U45121010": {
        "nombre": "BOLSO MARINERO 5L",
        "precio": 29500
    },
    "U45121011": {
        "nombre": "BOLSO CONCORDIA",
        "precio": 165000
    },
    "U45121012": {
        "nombre": "BOLSO ROSARIO",
        "precio": 114000
    },
    "911511012": {
        "nombre": "TANKINI",
        "precio": 1680
    },
    "424116000": {
        "nombre": "PANCHAS SIN CORDON",
        "precio": 760
    },
    "424116001": {
        "nombre": "PANCHAS CON CORDON",
        "precio": 760
    },
    "424116002": {
        "nombre": "UTRALIVIANAS",
        "precio": 760
    },
    "22121305M": {
        "nombre": "ALPARGATA BASICA ADULTO COMBINADA",
        "precio": 23000
    },
    "22121307M": {
        "nombre": "ALPARGATA SIMIL YUTE FANTASÍA",
        "precio": 33000
    },
    "22112200M": {
        "nombre": "ALPARGATAS INYECTADAS JEAN",
        "precio": 23500
    },
    "22121304M": {
        "nombre": "ALPARGATA GOMA EVA REFORZADA ADULTO",
        "precio": 23000
    },
    "22121306M": {
        "nombre": "ALPARGATA INYECTADA SIMIL YUTE",
        "precio": 27500
    },
    "421134185": {
        "nombre": "SANDALIA PARANA",
        "precio": 122000
    },
    "421134186": {
        "nombre": "PANCHA BELISARIO",
        "precio": 152000
    },
    "421134187": {
        "nombre": "ZAPATILLA SIMON COMBINADA",
        "precio": 165500
    },
    "821134202": {
        "nombre": "ZAPATILLA RITA",
        "precio": 152000
    },
    "821134203": {
        "nombre": "SANDALIA ROMA",
        "precio": 175000
    },
    "821134204": {
        "nombre": "SANDALIA MARA",
        "precio": 138000
    },
    "821134205": {
        "nombre": "SANDALIA FILIPA",
        "precio": 129000
    },
    "421134182": {
        "nombre": "ZAPATILLA SIMON CUERO",
        "precio": 161000
    },
    "821134197": {
        "nombre": "BOTA JACINTA",
        "precio": 184000
    },
    "421134176": {
        "nombre": "ZAPATILLA FELIPE",
        "precio": 150000
    },
    "421134177": {
        "nombre": "ZAPATILLA COSQUIN",
        "precio": 152000
    },
    "421134178": {
        "nombre": "ZAPATO AQUILES",
        "precio": 146000
    },
    "421134165": {
        "nombre": "BOTA HARRY",
        "precio": 153400
    },
    "421134167": {
        "nombre": "ACORDONADO MONTANA",
        "precio": 140000
    },
    "421134168": {
        "nombre": "SANDALIA RIVADAVIA",
        "precio": 94000
    },
    "421134171": {
        "nombre": "ZAPATILLA COSQUIN",
        "precio": 113000
    },
    "421134154": {
        "nombre": "ZAPATILLA MURRAY",
        "precio": 131800
    },
    "421134155": {
        "nombre": "ZAPATILLA BRUCE",
        "precio": 119600
    },
    "421134156": {
        "nombre": "ZAPATO SIENA",
        "precio": 41070
    },
    "421134157": {
        "nombre": "BOTA HARRISON",
        "precio": 131500
    },
    "421134160": {
        "nombre": "ZAPATILLA BRUCE",
        "precio": 36890
    },
    "421134161": {
        "nombre": "MOCASIN ARRAYANES",
        "precio": 57000
    },
    "421134162": {
        "nombre": "SANDALIA BUSTILLO",
        "precio": 55200
    },
    "421134158": {
        "nombre": "BORCEGO ORMA",
        "precio": 182000
    },
    "421134159": {
        "nombre": "BORCEGO QUESADA",
        "precio": 44470
    },
    "421116000": {
        "nombre": "ZAPATILLA LAGO",
        "precio": 118000
    },
    "421116001": {
        "nombre": "SANDALIA RIVADAVIA",
        "precio": 90000
    },
    "821134188": {
        "nombre": "BORCEGO ANA",
        "precio": 159000
    },
    "821134189": {
        "nombre": "BOTA AMANDA",
        "precio": 154000
    },
    "821134190": {
        "nombre": "BOTA JUANA INVIERNO",
        "precio": 145000
    },
    "821134192": {
        "nombre": "ZAPATILLA NUMANCIA RECICLADA",
        "precio": 131000
    },
    "821134193": {
        "nombre": "ZAPATILLA SOFIA CUERO",
        "precio": 152000
    },
    "821134173": {
        "nombre": "BOTA HELENA",
        "precio": 145400
    },
    "821134174": {
        "nombre": "BOTA AMALIA",
        "precio": 124000
    },
    "821134175": {
        "nombre": "BOTA JUANA",
        "precio": 129000
    },
    "821134176": {
        "nombre": "SANDALIA DULCE",
        "precio": 125000
    },
    "821134177": {
        "nombre": "SANDALIA DESEADO",
        "precio": 107000
    },
    "821134178": {
        "nombre": "SANDALIA CARCARAÑA",
        "precio": 82000
    },
    "821134179": {
        "nombre": "ZAPATILLA YUSPE",
        "precio": 117000
    },
    "821134126": {
        "nombre": "BORCEGO JANER",
        "precio": 112900
    },
    "821134127": {
        "nombre": "BORCEGO MATACO",
        "precio": 135000
    },
    "821134128": {
        "nombre": "BOTA NAPOLES",
        "precio": 38830
    },
    "821134129": {
        "nombre": "BOTA SALMA",
        "precio": 189000
    },
    "821134130": {
        "nombre": "BOTA TUCSON",
        "precio": 44810
    },
    "821134131": {
        "nombre": "ZAPATILLA NUMANCIA",
        "precio": 117100
    },
    "911118010": {
        "nombre": "BUZO FUTBOL",
        "precio": 1500
    },
    "911118012": {
        "nombre": "CANGURO PILAR",
        "precio": 38200
    },
    "U24101000": {
        "nombre": "NAUTICO ACORDONADO",
        "precio": 10580
    },
    "U21116002": {
        "nombre": "ALPARGATA SIMIL YUTE COMBINADA",
        "precio": 32500
    },
    "U21116003": {
        "nombre": "ALPARGATA SIMIL YUTE RECORTE PUNTERA",
        "precio": 33000
    },
    "824122002": {
        "nombre": "ALPARGATA GUILLERMINA SIMIL YUTE",
        "precio": 33000
    },
    "824122003": {
        "nombre": "ALPARGATA CULULU SIMIL YUTE",
        "precio": 45500
    },
    "U21116006": {
        "nombre": "ALPARGATA ACORDONADA SIMIL YUTE",
        "precio": 45500
    },
    "821134132": {
        "nombre": "SANDALIA MONTE",
        "precio": 61700
    },
    "821134133": {
        "nombre": "SANDALIA ALARCES",
        "precio": 66990
    },
    "821134134": {
        "nombre": "SANDALIA CASTAñARES",
        "precio": 57600
    },
    "821134135": {
        "nombre": "SANDALIA PETUNIA",
        "precio": 99000
    },
    "U45173016": {
        "nombre": "CHALECO SKY",
        "precio": 17140
    },
    "U45173017": {
        "nombre": "CHALECO KAYAK",
        "precio": 15870
    },
    "U45173018": {
        "nombre": "KAYAK 3P",
        "precio": 244950
    },
    "U45173019": {
        "nombre": "CULIPATIN",
        "precio": 14490
    },
    "U45173127": {
        "nombre": "KAYAK 1 PERSONA",
        "precio": 177100
    },
    "U45173128": {
        "nombre": "SALVAVIDAS TORPEDO",
        "precio": 14490
    },
    "U45173129": {
        "nombre": "SALVAVIDAS CIRCULAR",
        "precio": 34040
    },
    "U45173130": {
        "nombre": "CARRITO",
        "precio": 32090
    },
    "U45173131": {
        "nombre": "ASIENTO DE TELA",
        "precio": 6840
    },
    "821134136": {
        "nombre": "ZAPATILLA LUISA",
        "precio": 65800
    },
    "U451730021": {
        "nombre": "TAMBUCHO BERMEJO",
        "precio": 16450
    },
    "U45106001": {
        "nombre": "MANTA MULTIFUNCION",
        "precio": 57500
    },
    "U11122003": {
        "nombre": "CAMISA CAMPO",
        "precio": 52000
    },
    "843173011": {
        "nombre": "BRAZALLETE CUERO Y APLIQUE",
        "precio": 28000
    },
    "843173012": {
        "nombre": "BRAZALETE CUERO APLIQUE CIRCULAR",
        "precio": 41500
    },
    "843173013": {
        "nombre": "PULSER FINA CUERO Y APLQIUE",
        "precio": 15500
    },
    "843173014": {
        "nombre": "PULSERA VIDRIO FACETADO",
        "precio": 23000
    },
    "843174000": {
        "nombre": "ESCLAVA ABIERTA CON DIJE",
        "precio": 41500
    },
    "843174002": {
        "nombre": "BRAZALETE GOLPEADO CINCELADO",
        "precio": 33400
    },
    "843174003": {
        "nombre": "BRAZALETE EN V",
        "precio": 1050
    },
    "843174004": {
        "nombre": "BRAZALETE ANCHO",
        "precio": 39100
    },
    "843174005": {
        "nombre": "BRAZALETE GOLPEADO LISO",
        "precio": 55500
    },
    "843174001": {
        "nombre": "ESCLAVA CERRADA SIN DIJE",
        "precio": 18700
    },
    "843174006": {
        "nombre": "PULSERA FINA GOLPEADA BOMBEADA",
        "precio": 24400
    },
    "843174007": {
        "nombre": "ANILLO GRANDE",
        "precio": 23500
    },
    "843174008": {
        "nombre": "ANILLO CHICO",
        "precio": 22500
    },
    "843174009": {
        "nombre": "ROSARIO PULSERA",
        "precio": 20000
    },
    "843174010": {
        "nombre": "ESCLAVA CERRADA CON DIJE",
        "precio": 650
    },
    "843174011": {
        "nombre": "ANILLO GOLPEADO ABIERTO",
        "precio": 39000
    },
    "843174012": {
        "nombre": "ESCLAVA CHAPA GOLPEADA",
        "precio": 45500
    },
    "843174013": {
        "nombre": "ESCLAVA ABIERTA ESPECIAL",
        "precio": 5880
    },
    "843174014": {
        "nombre": "PULSERA CALADA ESPECIAL",
        "precio": 24400
    },
    "843174017": {
        "nombre": "PULSERA ALUMINIO Y CUERO",
        "precio": 47200
    },
    "843174020": {
        "nombre": "ANILO GRANDE ALPACA Y RESINA COLOR",
        "precio": 9430
    },
    "843174021": {
        "nombre": "PULSERA DE AGUAYO Y ALPACA",
        "precio": 3450
    },
    "842130000": {
        "nombre": "TIENTOS EN HILOS TRENZADOS",
        "precio": 14000
    },
    "842134000": {
        "nombre": "GARGANTILLA  DE GAMUZA",
        "precio": 48000
    },
    "842154001": {
        "nombre": "TIENTO MULTI HILOS",
        "precio": 1380
    },
    "842154002": {
        "nombre": "TIENTO MULTIGAMUZA",
        "precio": 15000
    },
    "842173011": {
        "nombre": "ROSARIO SEMILLAS",
        "precio": 55500
    },
    "842174000": {
        "nombre": "GARGANTILLA CON DIJE",
        "precio": 1320
    },
    "842174001": {
        "nombre": "GARGANTILLA LISA",
        "precio": 26500
    },
    "842174002": {
        "nombre": "ROSARIO COLLAR",
        "precio": 48000
    },
    "842174016": {
        "nombre": "GARGANTILLA FINA CERRADA",
        "precio": 21900
    },
    "842174017": {
        "nombre": "DECENARIO COLLAR",
        "precio": 21500
    },
    "842174018": {
        "nombre": "DIJE DOBLE CON PIEDRA",
        "precio": 44500
    },
    "842174019": {
        "nombre": "DIJE PIEDRA ONIX Y ALPACA",
        "precio": 19600
    },
    "842174020": {
        "nombre": "COLLAR 5 ARGOLLAS",
        "precio": 39100
    },
    "842174021": {
        "nombre": "GARGANTILLA CON PIEDRAS",
        "precio": 950
    },
    "842174022": {
        "nombre": "DECENARIO COLLAR SEMILLAS",
        "precio": 21000
    },
    "842174023": {
        "nombre": "COLLAR DIJE DOBLE CON TIRAS DE GAMUZA",
        "precio": 36800
    },
    "842174024": {
        "nombre": "CADENA CHATA ACERO",
        "precio": 8100
    },
    "842174025": {
        "nombre": "COLLAR LARGO DE SEMILLAS CON DIJE GRANDE",
        "precio": 43500
    },
    "843154000": {
        "nombre": "PULSERA TIENTO GAMUZA",
        "precio": 15200
    },
    "843174018": {
        "nombre": "ANILLO ALUMINIO Y CUERO",
        "precio": 33200
    },
    "843174019": {
        "nombre": "ANILLO CHICO ALPACA Y RESINA COLOR",
        "precio": 6210
    },
    "842174014": {
        "nombre": "CADENA DE ACERO QUIRUGICO FINA",
        "precio": 240
    },
    "842174015": {
        "nombre": "CADENA DE ACERO QUIRUGICO GRUESA",
        "precio": 9500
    },
=======
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "845173001": {
        "nombre": "PIEDRA ESPECIAL",
        "precio": 480
    },
    "845174000": {
        "nombre": "ARO CALADO",
        "precio": 4370
    },
    "845174001": {
        "nombre": "ARO GRANDE GOLPEADO",
        "precio": 23000
    },
<<<<<<< HEAD
=======
    "844134022": {
        "nombre": "CINTO VETA",
        "precio": 39500
    },
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "845174002": {
        "nombre": "ARO CHICO GOLPEADO",
        "precio": 20900
    },
    "845174003": {
        "nombre": "DIJE CHICO",
        "precio": 38500
    },
    "845174004": {
        "nombre": "DIJE GRANDE",
        "precio": 50500
    },
    "845174005": {
        "nombre": "DIJE GRANDE DOBLE",
        "precio": 24200
    },
    "845174006": {
        "nombre": "TUPUS RUANA",
        "precio": 6080
    },
    "845174007": {
        "nombre": "PRENDEDOR",
        "precio": 43000
<<<<<<< HEAD
=======
    },
    "845174009": {
        "nombre": "PRENSA BILLETE ANCHO",
        "precio": 790
    },
    "845174010": {
        "nombre": "ADORNO ESCRITORIO",
        "precio": 880
    },
    "845174011": {
        "nombre": "DIJE GRANDE SILUETA",
        "precio": 32000
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "845174015": {
        "nombre": "SEÑALADOR",
        "precio": 5520
    },
    "845174020": {
        "nombre": "ARGOLLA CRIOLLA MEDIANA",
        "precio": 82500
    },
    "845174021": {
        "nombre": "ARGOLLA CRIOLLA GRANDE",
        "precio": 84600
    },
    "845174022": {
        "nombre": "ARGOLLA PLATA CON BRISURA CHICA",
        "precio": 25600
    },
    "845174023": {
        "nombre": "ARGOLLA BRISURA MEDIANA",
        "precio": 29900
    },
    "845174024": {
        "nombre": "ARGOLLA CON BRISURA GRANDE",
        "precio": 35900
    },
    "845174027": {
        "nombre": "ARGOLLA COMUN FINITA GRANDE",
        "precio": 40900
    },
    "845174028": {
        "nombre": "ARO ZIRCON PLATA 925 CHICO",
        "precio": 30700
    },
    "845174029": {
        "nombre": "ARO ZIRCON PLATA 925 MEDIANO",
        "precio": 34400
    },
    "845174030": {
        "nombre": "ARO ZIRCON PLATA 925 GRANDE",
        "precio": 39100
    },
    "844134012": {
        "nombre": "LONJA DE CUERO CRUDO",
        "precio": 26700
    },
    "843173010": {
        "nombre": "PULSERA TRENZADA GAMUZADA",
        "precio": 19000
    },
    "843173011": {
        "nombre": "BRAZALLETE CUERO Y APLIQUE",
        "precio": 28000
    },
    "843173012": {
        "nombre": "BRAZALETE CUERO APLIQUE CIRCULAR",
        "precio": 41500
    },
    "843173013": {
        "nombre": "PULSER FINA CUERO Y APLQIUE",
        "precio": 15500
    },
    "843173014": {
        "nombre": "PULSERA VIDRIO FACETADO",
        "precio": 23000
    },
    "843174000": {
        "nombre": "ESCLAVA ABIERTA CON DIJE",
        "precio": 41500
    },
    "843174001": {
        "nombre": "ESCLAVA CERRADA SIN DIJE",
        "precio": 18700
    },
    "843174002": {
        "nombre": "BRAZALETE GOLPEADO CINCELADO",
        "precio": 33400
    },
    "843174003": {
        "nombre": "BRAZALETE EN V",
        "precio": 1050
    },
    "843174004": {
        "nombre": "BRAZALETE ANCHO",
        "precio": 39100
    },
    "843174005": {
        "nombre": "BRAZALETE GOLPEADO LISO",
        "precio": 55500
    },
    "843174006": {
        "nombre": "PULSERA FINA GOLPEADA BOMBEADA",
        "precio": 24400
    },
    "843174007": {
        "nombre": "ANILLO GRANDE",
        "precio": 23500
    },
    "843174008": {
        "nombre": "ANILLO CHICO",
        "precio": 22500
    },
    "843174009": {
        "nombre": "ROSARIO PULSERA",
        "precio": 20000
    },
    "843174010": {
        "nombre": "ESCLAVA CERRADA CON DIJE",
        "precio": 650
    },
    "843174011": {
        "nombre": "ANILLO GOLPEADO ABIERTO",
        "precio": 39000
    },
    "843174013": {
        "nombre": "ESCLAVA ABIERTA ESPECIAL",
        "precio": 5880
    },
    "843174014": {
        "nombre": "PULSERA CALADA ESPECIAL",
        "precio": 24400
    },
    "843174017": {
        "nombre": "PULSERA ALUMINIO Y CUERO",
        "precio": 47200
    },
    "843174012": {
        "nombre": "ESCLAVA CHAPA GOLPEADA",
        "precio": 45500
    },
    "843174018": {
        "nombre": "ANILLO ALUMINIO Y CUERO",
        "precio": 33200
    },
    "843174019": {
        "nombre": "ANILLO CHICO ALPACA Y RESINA COLOR",
        "precio": 6210
    },
    "843174020": {
        "nombre": "ANILO GRANDE ALPACA Y RESINA COLOR",
        "precio": 9430
    },
    "843174021": {
        "nombre": "PULSERA DE AGUAYO Y ALPACA",
        "precio": 3450
    },
    "842130000": {
        "nombre": "TIENTOS EN HILOS TRENZADOS",
        "precio": 14000
    },
    "842134000": {
        "nombre": "GARGANTILLA  DE GAMUZA",
        "precio": 48000
    },
    "842174016": {
        "nombre": "GARGANTILLA FINA CERRADA",
        "precio": 21900
    },
    "842174017": {
        "nombre": "DECENARIO COLLAR",
        "precio": 21500
    },
    "842174018": {
        "nombre": "DIJE DOBLE CON PIEDRA",
        "precio": 44500
    },
    "842174019": {
        "nombre": "DIJE PIEDRA ONIX Y ALPACA",
        "precio": 19600
    },
    "842174020": {
        "nombre": "COLLAR 5 ARGOLLAS",
        "precio": 39100
    },
    "842174021": {
        "nombre": "GARGANTILLA CON PIEDRAS",
        "precio": 950
    },
    "842174022": {
        "nombre": "DECENARIO COLLAR SEMILLAS",
        "precio": 21000
    },
    "842174023": {
        "nombre": "COLLAR DIJE DOBLE CON TIRAS DE GAMUZA",
        "precio": 36800
    },
    "842174024": {
        "nombre": "CADENA CHATA ACERO",
        "precio": 8100
    },
    "842174025": {
        "nombre": "COLLAR LARGO DE SEMILLAS CON DIJE GRANDE",
        "precio": 43500
    },
    "842154001": {
        "nombre": "TIENTO MULTI HILOS",
        "precio": 1380
    },
    "842154002": {
        "nombre": "TIENTO MULTIGAMUZA",
        "precio": 15000
    },
    "843154000": {
        "nombre": "PULSERA TIENTO GAMUZA",
        "precio": 15200
    },
    "842173011": {
        "nombre": "ROSARIO SEMILLAS",
        "precio": 55500
    },
    "842174000": {
        "nombre": "GARGANTILLA CON DIJE",
        "precio": 1320
    },
    "842174001": {
        "nombre": "GARGANTILLA LISA",
        "precio": 26500
    },
    "842174002": {
        "nombre": "ROSARIO COLLAR",
        "precio": 48000
    },
    "842174014": {
        "nombre": "CADENA DE ACERO QUIRUGICO FINA",
        "precio": 240
    },
    "842174015": {
        "nombre": "CADENA DE ACERO QUIRUGICO GRUESA",
        "precio": 9500
    },
    "442174000": {
        "nombre": "PASAPAÑUELO ALPACA",
        "precio": 45500
    },
    "442174001": {
        "nombre": "PASAPAÑUELO PENSAMIENTO",
        "precio": 29900
    },
    "442174002": {
        "nombre": "DIJE CRUZ GRANDE DE ALPACA BAÑADA EN PLATA",
        "precio": 23500
    },
    "441174003": {
        "nombre": "DIJE CRUZ CHICA DE ALPACA BAÑADA EN PLATA",
        "precio": 21000
    },
    "442106005": {
        "nombre": "PAÑUELO ESTAMPADO",
        "precio": 26500
    },
    "045174000": {
        "nombre": "CUNEROS CHICOS",
        "precio": 22100
    },
    "045174001": {
        "nombre": "CUNEROS GRANDES",
        "precio": 5880
    },
    "845174033": {
        "nombre": "Pin",
        "precio": 17500
    },
    "842134004": {
        "nombre": "DIJE CERAMICA ESCUDO ARGENTINA CON GAMUZA",
        "precio": 37000
    },
    "842134005": {
        "nombre": "DIJE ESCUDO ARGENTINA CON BASE DE CUERO",
        "precio": 46000
    },
    "U42174000": {
        "nombre": "PASAPAÑUELOS MANEA ALPACA",
        "precio": 43500
    },
    "842134002": {
        "nombre": "COLLAR HERRADURA",
        "precio": 35500
    },
    "842134003": {
        "nombre": "COLLAR LARGO GAMUZA CON DIJE DE ALPACA",
        "precio": 45500
    },
    "842173104": {
        "nombre": "COLLAR PIEDRA VOLCÁNICA CON DIJE DE ALPACA",
        "precio": 48500
    },
    "843134000": {
        "nombre": "PULSERA TIRAS DE GAMUZA",
        "precio": 26500
    },
    "U42134001": {
        "nombre": "LLAVERO DE CUERO CON MOSQUETÓN",
        "precio": 37000
    },
    "U45173169": {
        "nombre": "CUCHILLO PUÑALITO",
        "precio": 66000
    },
    "881134111": {
        "nombre": "PULSERA DE CUERO",
        "precio": 38000
    },
    "U45134010": {
        "nombre": "CUENTA GANADO CUERO CRUDO CON ALPACA",
        "precio": 81000
    },
    "841173002": {
        "nombre": "ARO GOLPEADO",
        "precio": 36500
    },
    "445173017": {
        "nombre": "MATE GRANDE",
        "precio": 5750
    },
    "445173018": {
        "nombre": "MATE MEDIANO",
        "precio": 4830
    },
    "445173020": {
        "nombre": "YERBERA",
        "precio": 6900
    },
    "445174000": {
        "nombre": "LLAVERO",
        "precio": 50500
    },
    "842134001": {
        "nombre": "COLAR TRENZADO GAMUZA",
        "precio": 47000
    },
    "842173103": {
        "nombre": "COLLAR VIDRIO FACETADO",
        "precio": 40500
    },
    "843173111": {
        "nombre": "ANILLO ALPACA BAÑADO EN PLATA",
        "precio": 38000
    },
<<<<<<< HEAD
    "442174000": {
        "nombre": "PASAPAÑUELO ALPACA",
        "precio": 45500
=======
    "844134020": {
        "nombre": "CINTURÓN DE CUERO CON HEBILLA DE ALPACA",
        "precio": 106500
    },
    "845173002": {
        "nombre": "PRENDEDOR ARGENTINA",
        "precio": 17500
    },
    "881134108": {
        "nombre": "PULSERA CUERO DIJE CUADRADO",
        "precio": 39000
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "U42134000": {
        "nombre": "PASAPAÑUELO DE CUERO",
        "precio": 25500
    },
    "U45173084": {
        "nombre": "CUCHILLO TRENZADO 24 TIRAS",
        "precio": 172500
    },
<<<<<<< HEAD
    "441174003": {
        "nombre": "DIJE CRUZ CHICA DE ALPACA BAÑADA EN PLATA",
        "precio": 21000
    },
    "442106005": {
        "nombre": "PAÑUELO ESTAMPADO",
        "precio": 26500
    },
    "045174000": {
        "nombre": "CUNEROS CHICOS",
        "precio": 22100
=======
    "U45173085": {
        "nombre": "CUCHILLO CIERVO Y ALPACA",
        "precio": 135700
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "U45173086": {
        "nombre": "CUCHILLO MADERA Y ALPACA",
        "precio": 135700
    },
    "111105000": {
        "nombre": "REMERA TERMICA ML",
        "precio": 28000
    },
    "111118003": {
        "nombre": "BUZO FRISA CUELLO REDONDO M/L H.",
        "precio": 46000
    },
    "U43134000": {
        "nombre": "PULSERA TRENZAS CUERO",
        "precio": 34500
    },
    "U43154000": {
        "nombre": "TIENTO GAMUZA",
        "precio": 6500
    },
    "U43173000": {
        "nombre": "PULSERA PIEDRA VOLCANICA",
        "precio": 25500
    },
    "U45134005": {
        "nombre": "LLAVERO CUERO",
        "precio": 48000
    },
    "111118004": {
        "nombre": "CHALECO DE FRIZA H. C/ CIERRE",
        "precio": 53000
    },
    "111118005": {
        "nombre": "CAMPERA DE FRIZA H.",
        "precio": 67500
    },
    "111118006": {
        "nombre": "BUZO MEDIO CIERRE FRIZA H.",
        "precio": 58500
    },
    "111108003": {
        "nombre": "BUZO MEDIO CIERRE POLAR H.",
        "precio": 59000
    },
    "111108004": {
        "nombre": "CHALECO DE POLAR C/ CIERRE H.",
        "precio": 53000
    },
    "111108005": {
        "nombre": "CAMPERA DE POLAR H.",
        "precio": 67500
    },
    "111122002": {
        "nombre": "REMERA M/ LARGA CUELLO O COLLARETA",
        "precio": 21500
    },
    "111138000": {
        "nombre": "CHOMBA M/LARGA (MICRO PIQUE PESCO)",
        "precio": 34000
    },
    "111514003": {
        "nombre": "CHOMBA ML JERSEY H.",
        "precio": 27000
    },
    "111514004": {
        "nombre": "CHOMBA MC JERSEY H.",
        "precio": 27000
    },
    "511138000": {
        "nombre": "CHOMBA MC PIQUE M.",
        "precio": 480
    },
    "511138002": {
        "nombre": "CHOMBA M/C MICROPIQUE MUJER.",
        "precio": 26700
    },
    "511138003": {
        "nombre": "CHOMBA M/L MICROPIQUE MUJER.",
        "precio": 28300
    },
    "511118000": {
        "nombre": "BUZO CUELLO REDONDO FRIZA M.",
        "precio": 38400
    },
    "511118001": {
        "nombre": "CHALECO FRIZA C/ CIERRE M.",
        "precio": 43500
    },
    "511122003": {
        "nombre": "REMERA CUELLO REDONDO TIRA DE LIMPIEZA ML M",
        "precio": 18500
    },
    "511122004": {
        "nombre": "REMERA CUELLO REDONDO TIRA DE LIMPIEZA MC M",
        "precio": 17500
    },
    "513118000": {
        "nombre": "MUJER CAMPERA CON CIERRE CUELLO ALTO (FRISA INVISIBLE)",
        "precio": 48700
    },
<<<<<<< HEAD
=======
    "511138000": {
        "nombre": "CHOMBA MC PIQUE M.",
        "precio": 480
    },
    "511138002": {
        "nombre": "CHOMBA M/C MICROPIQUE MUJER.",
        "precio": 26700
    },
    "511138003": {
        "nombre": "CHOMBA M/L MICROPIQUE MUJER.",
        "precio": 28300
    },
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "911122033": {
        "nombre": "MUSCULOSA PIJAMA",
        "precio": 36000
    },
    "911122035": {
        "nombre": "MUSCULOSA PIJAMA",
        "precio": 870
    },
    "912122005": {
        "nombre": "PANTALÓN PIJAMA",
        "precio": 1200
<<<<<<< HEAD
    },
    "111535000": {
        "nombre": "MAMELUCO IGNÍFUGO",
        "precio": 0
    },
    "111106301": {
        "nombre": "CAMPERA NEUQUEN",
        "precio": 210000
    },
    "112142000": {
        "nombre": "PANTALÓN CARGO STRETCH",
        "precio": 81000
    },
    "U11106010": {
        "nombre": "CAMISA CAIRO PAMPERO",
        "precio": 71500
    },
    "U11106011": {
        "nombre": "CHALECO REFLECTIVO",
        "precio": 35000
    },
    "U12106004": {
        "nombre": "PANTALÓN CAIRO DESMONTABLE",
        "precio": 97500
    },
    "U13122005": {
        "nombre": "CAMPERA SUREÑA C/ CAPUCHA",
        "precio": 190500
    },
    "U13122006": {
        "nombre": "CAMPERA RAIGAL PAMPERO",
        "precio": 142500
    },
    "U11505002": {
        "nombre": "BUZO STREET",
        "precio": 45000
    },
    "112142001": {
        "nombre": "PANTALON NOMADE",
        "precio": 55500
    },
    "412525005": {
        "nombre": "CARGO TERRANO",
        "precio": 94500
    },
    "111528005": {
        "nombre": "CAMISA OXFORD 60/40",
        "precio": 37000
    },
    "512541000": {
        "nombre": "JEAN CORDOBA MUJER",
        "precio": 40000
    },
    "11111001R": {
        "nombre": "CAMISA DE TRABAJO RAM",
        "precio": 25500
    },
    "11218001R": {
        "nombre": "PANTALON DE TRABAJO RAM",
        "precio": 25500
    },
    "U11106012": {
        "nombre": "CAMPERA REFLEX SOFTSHELL",
        "precio": 68000
    },
    "U11106013": {
        "nombre": "CHALECO TRIP",
        "precio": 79000
    },
    "U11106014": {
        "nombre": "CAMPERA TRIP",
        "precio": 130500
    },
    "U11122005": {
        "nombre": "REMERA CUELLO REDONDO",
        "precio": 19000
    },
    "U11122006": {
        "nombre": "REMERA CUELLO POLO",
        "precio": 28000
    },
    "U11505000": {
        "nombre": "BUZO CUELLO REDONDO",
        "precio": 38000
    },
    "U11505001": {
        "nombre": "BUZO CON CAPUCHA",
        "precio": 57000
    },
    "412106112": {
        "nombre": "PANTALÓN CHINO CONFORT",
        "precio": 65500
    },
    "113538000": {
        "nombre": "PARKA FR",
        "precio": 107000
    },
    "113106106": {
        "nombre": "CAMPERA TRUCKER",
        "precio": 61500
    },
    "111535001": {
        "nombre": "MAMELUCO IGNIFUGO ARAMIDA",
        "precio": 141000
    },
    "312330000": {
        "nombre": "BERMUDA TERRANO",
        "precio": 75500
=======
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "91228001M": {
        "nombre": "BOMBACHA LISA NIÑO",
        "precio": 39000
    },
    "812541002": {
        "nombre": "PANT. PEDRAZA M. CLASICO DENIM 9.5OZ",
        "precio": 1400
    },
    "61228101M": {
        "nombre": "BOMBACHA DE MUJER",
        "precio": 43500
    },
    "612107001": {
        "nombre": "BOMBACHA MUJER ELASTIZADA",
        "precio": 59500
    },
    "51218001M": {
        "nombre": "PANTALÓN CARGO DE TRABAJO MUJER",
        "precio": 57500
<<<<<<< HEAD
=======
    },
    "412506009": {
        "nombre": "PANTALÓN CHINO",
        "precio": 58000
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "412541000": {
        "nombre": "PANT. BELGRANO H. P. ANG DENIM 9.5OZ",
        "precio": 42900
    },
<<<<<<< HEAD
    "412506009": {
        "nombre": "PANTALÓN CHINO",
        "precio": 58000
    },
=======
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "41210102M": {
        "nombre": "PANTALÓN CARGO SUMALAO",
        "precio": 79000
    },
    "41210103M": {
        "nombre": "PANTALÓN CARGO SUMALAO",
        "precio": 76400
    },
    "412104001": {
        "nombre": "JEAN WORKER",
        "precio": 38500
    },
    "412104007": {
        "nombre": "JEAN RANGER PAMPERO",
        "precio": 40500
<<<<<<< HEAD
    },
    "612107001": {
        "nombre": "BOMBACHA MUJER ELASTIZADA",
        "precio": 59500
    },
    "61228101M": {
        "nombre": "BOMBACHA DE MUJER",
        "precio": 43500
=======
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "112541001": {
        "nombre": "JEAN CORDOBA STONE (CLASICO LYCRA 5 BOL)",
        "precio": 46500
    },
    "11181001M": {
        "nombre": "MAMELUCO MANGA RANGLAN H.",
        "precio": 69500
    },
    "11181002M": {
        "nombre": "MAMELUCO MANGA RANGLAN H. DENIM",
        "precio": 143000
    },
    "11213001M": {
        "nombre": "PANTALÓN CARGO DE TRABAJO H.",
        "precio": 30500
    },
    "112130101": {
        "nombre": "PANTALÓN CARGO DE TRABAJO H.",
        "precio": 600
    },
    "112152000M": {
        "nombre": "BERMUDA RIPSTOP",
        "precio": 62000
    },
    "11218001M": {
        "nombre": "PANTALÓN DE TRABAJO HOMBRE",
        "precio": 36000
    },
<<<<<<< HEAD
    "844145001": {
        "nombre": "CINTO ACACIA M.35 SUELA",
        "precio": 3720
    },
    "844145002": {
        "nombre": "CINTO SUELA ALERCE 40MM",
        "precio": 26000
    },
    "844134000": {
        "nombre": "CINTO YATAY BORD.ROMBO 25",
        "precio": 35500
    },
    "844134001": {
        "nombre": "CINTO JACARANDÁ CON OJALILLOS 40MM",
        "precio": 770
    },
    "844134002": {
        "nombre": "CINTO LAUREL 15MM",
        "precio": 3500
    },
    "844134003": {
        "nombre": "FAJA LENGA 40MM",
        "precio": 20000
    },
    "844134005": {
        "nombre": "CINTO SUELA CALA 25MM",
        "precio": 1640
    },
    "844134006": {
        "nombre": "CINTO SUELA PARAISO 35MM",
        "precio": 25800
    },
    "844134007": {
        "nombre": "RIÑONERA DIENTE DE LEÓN",
        "precio": 11270
    },
    "844134008": {
        "nombre": "CINTO GALA",
        "precio": 35900
    },
    "844134009": {
        "nombre": "FAJA CON RECORTE Y TACHAS",
        "precio": 59300
    },
    "844134010": {
        "nombre": "CINTO 15 MM",
        "precio": 19500
    },
    "844106000": {
        "nombre": "CINTO ARRAYAN M.35 SOGA/SUELA",
        "precio": 21600
    },
    "811134107": {
        "nombre": "BILLETERA CABRAL H. NOBUK COMBINADO",
        "precio": 25300
    },
    "811134108": {
        "nombre": "BILLETERA NEUQUEN H. CUERO ANILINA",
        "precio": 25800
    },
    "982116000": {
        "nombre": "MOCHILA HORNERITO RAYAS",
        "precio": 1290
    },
    "982116001": {
        "nombre": "MOCHILA HORNERITO CAMUFLADA",
        "precio": 990
    },
    "982116002": {
        "nombre": "MOCHILA HORNERITO ESTAMPADA",
        "precio": 2880
    },
    "944145000": {
        "nombre": "CINTO CHURQUI BORD.25 SUELA",
        "precio": 18000
    },
    "944145001": {
        "nombre": "CINTO QUEBRACHILLO 30 SUELA",
        "precio": 9500
    },
    "944106000": {
        "nombre": "CINTO LAPACHILLO LISO 30 SOGA",
        "precio": 8990
    },
    "842134004": {
        "nombre": "DIJE CERAMICA ESCUDO ARGENTINA CON GAMUZA",
        "precio": 37000
    },
    "842134005": {
        "nombre": "DIJE ESCUDO ARGENTINA CON BASE DE CUERO",
        "precio": 46000
    },
    "U42174000": {
        "nombre": "PASAPAÑUELOS MANEA ALPACA",
        "precio": 43500
    },
    "845174033": {
        "nombre": "Pin",
        "precio": 17500
    },
    "U45134010": {
        "nombre": "CUENTA GANADO CUERO CRUDO CON ALPACA",
        "precio": 81000
    },
    "841173002": {
        "nombre": "ARO GOLPEADO",
        "precio": 36500
    },
    "842173103": {
        "nombre": "COLLAR VIDRIO FACETADO",
        "precio": 40500
    },
    "843173111": {
        "nombre": "ANILLO ALPACA BAÑADO EN PLATA",
        "precio": 38000
    },
    "844134020": {
        "nombre": "CINTURÓN DE CUERO CON HEBILLA DE ALPACA",
        "precio": 106500
    },
    "845173002": {
        "nombre": "PRENDEDOR ARGENTINA",
        "precio": 17500
    },
    "881134108": {
        "nombre": "PULSERA CUERO DIJE CUADRADO",
        "precio": 39000
    },
    "842134002": {
        "nombre": "COLLAR HERRADURA",
        "precio": 35500
    },
    "842134003": {
        "nombre": "COLLAR LARGO GAMUZA CON DIJE DE ALPACA",
        "precio": 45500
    },
    "842173104": {
        "nombre": "COLLAR PIEDRA VOLCÁNICA CON DIJE DE ALPACA",
        "precio": 48500
    },
    "843134000": {
        "nombre": "PULSERA TIRAS DE GAMUZA",
        "precio": 26500
    },
    "U42134001": {
        "nombre": "LLAVERO DE CUERO CON MOSQUETÓN",
        "precio": 37000
    },
    "U45173169": {
        "nombre": "CUCHILLO PUÑALITO",
        "precio": 66000
    },
    "881134111": {
        "nombre": "PULSERA DE CUERO",
        "precio": 38000
    },
    "U00174000": {
        "nombre": "BOMBILLA ALPACA",
        "precio": 40500
    },
    "U00174001": {
        "nombre": "HEBILLA CINTURON",
        "precio": 43000
    },
    "U45134005": {
        "nombre": "LLAVERO CUERO",
        "precio": 48000
    },
    "U45173084": {
        "nombre": "CUCHILLO TRENZADO 24 TIRAS",
        "precio": 172500
    },
    "U45173085": {
        "nombre": "CUCHILLO CIERVO Y ALPACA",
        "precio": 135700
    },
    "U45173086": {
        "nombre": "CUCHILLO MADERA Y ALPACA",
        "precio": 135700
    },
    "U42134000": {
        "nombre": "PASAPAÑUELO DE CUERO",
        "precio": 25500
    },
    "842134001": {
        "nombre": "COLAR TRENZADO GAMUZA",
        "precio": 47000
    },
    "U43134000": {
        "nombre": "PULSERA TRENZAS CUERO",
        "precio": 34500
    },
    "U43154000": {
        "nombre": "TIENTO GAMUZA",
        "precio": 6500
    },
    "U43173000": {
        "nombre": "PULSERA PIEDRA VOLCANICA",
        "precio": 25500
    },
    "844134012": {
        "nombre": "LONJA DE CUERO CRUDO",
        "precio": 26700
    },
    "843173010": {
        "nombre": "PULSERA TRENZADA GAMUZADA",
        "precio": 19000
    },
    "824106005": {
        "nombre": "SANDALIA TIRAS",
        "precio": 25700
    },
    "824116002": {
        "nombre": "PANCHA ULTRALIVIANA M.",
        "precio": 29500
    },
    "824122000": {
        "nombre": "ALPARGATA ACORDONADA COSTEÑA",
        "precio": 45500
    },
    "824106004": {
        "nombre": "SANDALIA MOñO",
        "precio": 35800
    },
    "111138003": {
        "nombre": "CHOMBA M/CORTA  (MICRO PIQUE PESCO H.)",
        "precio": 30000
    },
    "111140000": {
        "nombre": "REMERA CUELLO REDONDO BASICA M/C H.",
        "precio": 20000
    },
    "111104000": {
        "nombre": "CAMISA DE TRABAJO H.M/L DENIM",
        "precio": 52000
    },
    "111104001": {
        "nombre": "MAMELUCO MANGA RANGLAN H.DENIM",
        "precio": 64000
    },
    "211105507": {
        "nombre": "CHALECO CANVAS",
        "precio": 67000
    },
    "11111001M": {
        "nombre": "CAMISA DE TRABAJO H.M/L",
        "precio": 34500
    },
    "312506001": {
        "nombre": "PANTALÓN CARGO ELASTIZADO",
        "precio": 63000
    },
    "31250601M": {
        "nombre": "PANTALÓN CARGO ELASTIZADO JOSE",
        "precio": 72500
    },
    "31217001M": {
        "nombre": "PANTALÓN CARGO CAZADOR II",
        "precio": 57500
=======
    "212500001": {
        "nombre": "BOMBACHA LISA DENIM HOMBRE",
        "precio": 59000
    },
    "212518001M": {
        "nombre": "BOMBACHA RIPSTOP",
        "precio": 48500
    },
    "113106104": {
        "nombre": "CAMPERA BAJO CERO",
        "precio": 201000
    },
    "212105520": {
        "nombre": "PANTALÓN CARGO FIT CAMUFLADO",
        "precio": 67500
    },
    "32170002M": {
        "nombre": "PANTALÓN CARGO RIPSTOP",
        "precio": 66000
    },
    "U12106004": {
        "nombre": "PANTALÓN CAIRO DESMONTABLE",
        "precio": 97500
    },
    "U11106010": {
        "nombre": "CAMISA CAIRO PAMPERO",
        "precio": 71500
    },
    "U11106011": {
        "nombre": "CHALECO REFLECTIVO",
        "precio": 35000
    },
    "U13122005": {
        "nombre": "CAMPERA SUREÑA C/ CAPUCHA",
        "precio": 190500
    },
    "U13122006": {
        "nombre": "CAMPERA RAIGAL PAMPERO",
        "precio": 142500
    },
    "111535000": {
        "nombre": "MAMELUCO IGNÍFUGO",
        "precio": 0
    },
    "112142000": {
        "nombre": "PANTALÓN CARGO STRETCH",
        "precio": 81000
    },
    "111106301": {
        "nombre": "CAMPERA NEUQUEN",
        "precio": 210000
    },
    "111528005": {
        "nombre": "CAMISA OXFORD 60/40",
        "precio": 37000
    },
    "512541000": {
        "nombre": "JEAN CORDOBA MUJER",
        "precio": 40000
    },
    "U11505002": {
        "nombre": "BUZO STREET",
        "precio": 45000
    },
    "11111001R": {
        "nombre": "CAMISA DE TRABAJO RAM",
        "precio": 25500
    },
    "11218001R": {
        "nombre": "PANTALON DE TRABAJO RAM",
        "precio": 25500
    },
    "112142001": {
        "nombre": "PANTALON NOMADE",
        "precio": 55500
    },
    "412525005": {
        "nombre": "CARGO TERRANO",
        "precio": 94500
    },
    "U11106012": {
        "nombre": "CAMPERA REFLEX SOFTSHELL",
        "precio": 68000
    },
    "U11106013": {
        "nombre": "CHALECO TRIP",
        "precio": 79000
    },
    "U11106014": {
        "nombre": "CAMPERA TRIP",
        "precio": 130500
    },
    "U11122005": {
        "nombre": "REMERA CUELLO REDONDO",
        "precio": 19000
    },
    "U11122006": {
        "nombre": "REMERA CUELLO POLO",
        "precio": 28000
    },
    "U11505000": {
        "nombre": "BUZO CUELLO REDONDO",
        "precio": 38000
    },
    "U11505001": {
        "nombre": "BUZO CON CAPUCHA",
        "precio": 57000
    },
    "412106112": {
        "nombre": "PANTALÓN CHINO CONFORT",
        "precio": 65500
    },
    "113538000": {
        "nombre": "PARKA FR",
        "precio": 107000
    },
    "113106106": {
        "nombre": "CAMPERA TRUCKER",
        "precio": 61500
    },
    "111535001": {
        "nombre": "MAMELUCO IGNIFUGO ARAMIDA",
        "precio": 141000
    },
    "312330000": {
        "nombre": "BERMUDA TERRANO",
        "precio": 75500
    },
    "411106001": {
        "nombre": "BOSSA RULITO",
        "precio": 9900
    },
    "411106002": {
        "nombre": "CUELLO ALTO CON BOTON",
        "precio": 2940
    },
    "411106003": {
        "nombre": "SWEATER POLICIAL",
        "precio": 107500
    },
    "411106008": {
        "nombre": "BOSA GALVAN",
        "precio": 84500
    },
    "411122073": {
        "nombre": "SWEATER NEUQUEN MOLINADO",
        "precio": 21550
    },
    "411122074": {
        "nombre": "SWEATER BOSA TORREON",
        "precio": 13200
    },
    "411122075": {
        "nombre": "CUELLO SMOKING",
        "precio": 6600
    },
    "411122084": {
        "nombre": "SWEATER ACONCAGUA VERANO",
        "precio": 19000
    },
    "411122059": {
        "nombre": "CAMPERA SAN CARLOS",
        "precio": 100000
    },
    "411122024": {
        "nombre": "SWEATER SAN CARLOS MEDIO CIERRE",
        "precio": 87000
    },
    "411122000": {
        "nombre": "SWEATER POCITOS",
        "precio": 20000
    },
    "411122008": {
        "nombre": "CAMPERA POMA CON CIERRE",
        "precio": 98500
    },
    "411122010": {
        "nombre": "SWEATER PUEBLO CUELLO CONTRATONO",
        "precio": 960
    },
    "411122011": {
        "nombre": "CAMPERA FRONDA",
        "precio": 2660
    },
    "411122012": {
        "nombre": "SWEATER SIERRA ESC V",
        "precio": 20000
    },
    "411122162": {
        "nombre": "SWEATER CENTENERA Bosa",
        "precio": 51100
    },
    "411122163": {
        "nombre": "SWEATER SAN IGNACIO",
        "precio": 97500
    },
    "411122164": {
        "nombre": "SWEATER SAN ESTEBAN",
        "precio": 33100
    },
    "411122165": {
        "nombre": "SWEATER SAN FELIPE",
        "precio": 31900
    },
    "411122166": {
        "nombre": "CHALECO CONDARCO",
        "precio": 69000
    },
    "411122167": {
        "nombre": "SWEATER NEUQUEN BOSA",
        "precio": 72000
    },
    "411122121": {
        "nombre": "CAMPERA LA PAMPA",
        "precio": 128500
    },
    "411122146": {
        "nombre": "BOSA OLIVO",
        "precio": 51100
    },
    "411122147": {
        "nombre": "BOSA CLAROMECO",
        "precio": 20000
    },
    "411122148": {
        "nombre": "BOSA PINAR",
        "precio": 65200
    },
    "411122191": {
        "nombre": "CAMPERA ACONQUIJA",
        "precio": 87500
    },
    "411122056": {
        "nombre": "SWEATER SAN FRANCISCO",
        "precio": 33800
    },
    "411122103": {
        "nombre": "BOSA RAYADO",
        "precio": 20000
    },
    "411122226": {
        "nombre": "SWEATER BUENOS AIRES",
        "precio": 70500
    },
    "411122211": {
        "nombre": "SWEATER ACONCAGUA LISO",
        "precio": 90000
    },
    "411135002": {
        "nombre": "CUELLO REDONDO PERICO HOMBRE",
        "precio": 3240
    },
    "411135004": {
        "nombre": "SWEATER POLICIAL URBANO",
        "precio": 34560
    },
    "411135005": {
        "nombre": "CUELLO SMOKING MANANTIALES",
        "precio": 16200
    },
    "411135006": {
        "nombre": "CUELLO SMOKING ESPARZA",
        "precio": 67800
    },
    "411135017": {
        "nombre": "SWEATER CHACO",
        "precio": 72900
    },
    "411135000": {
        "nombre": "SWEATER ACONCAGUA",
        "precio": 99000
    },
    "411514006": {
        "nombre": "SWEATER SALINAS",
        "precio": 9900
    },
    "411539001": {
        "nombre": "SWEATER ACONQUIJA H. 1/2CIERRE ALG/LANA",
        "precio": 79500
    },
    "411540001": {
        "nombre": "SWEATER MERCEDARIO H. V ALG./LANA",
        "precio": 66500
    },
    "412122202": {
        "nombre": "SWETER NEUQUEN ESCOTE EN V",
        "precio": 72000
    },
    "411514107": {
        "nombre": "CHALECO CONDARCO",
        "precio": 66500
    },
    "411514111": {
        "nombre": "SWEATER MOLINO",
        "precio": 78000
    },
    "411514112": {
        "nombre": "SWEATER TAFÍ",
        "precio": 82500
    },
    "412134102": {
        "nombre": "ZAPATO CHALTEN",
        "precio": 19900
    },
    "413106000": {
        "nombre": "CAMPERA TRELEW H.MATELASEE",
        "precio": 144500
    },
    "413106001": {
        "nombre": "CHALECO CHALTEN H.ROMBOS",
        "precio": 650
    },
    "413106003": {
        "nombre": "CHALECO TRELEW H.MATELASEE",
        "precio": 112000
    },
    "413106004": {
        "nombre": "CHALECO TRONADOR H. MATELASEE C/POLAR",
        "precio": 112000
    },
    "413106005": {
        "nombre": "CAMPERA TRONADOR H. MATELASEE C/POLAR",
        "precio": 6150
    },
    "413106006": {
        "nombre": "CHALECO CATEDRAL H. MATELASEE C/TAFETA",
        "precio": 9900
    },
    "413106007": {
        "nombre": "CHALECO  LAUREL HOMBRE CANELON ANCHO",
        "precio": 11300
    },
    "413106008": {
        "nombre": "CAMPERA TILO HOMBRE CANELON ANCHO",
        "precio": 13900
    },
    "413106009": {
        "nombre": "CHALECO MAIMARA",
        "precio": 3500
    },
    "413106013": {
        "nombre": "CHALECO VALLE GRANDE VERANO HOMBRE",
        "precio": 112000
    },
    "413106014": {
        "nombre": "CHALECO ALTA MONTAÑA (POLO)",
        "precio": 119700
    },
    "413106015": {
        "nombre": "CAMPERA ALTA MONTAÑA (POLO)",
        "precio": 22320
    },
    "411540005": {
        "nombre": "SWEATER RIO GRANDE",
        "precio": 95600
    },
    "413109001": {
        "nombre": "PARKA ROBLEDO C/CAPUCHA TRUCKER",
        "precio": 3400
    },
    "413122000": {
        "nombre": "SWEATER V CALAFATE H.ROMBOS",
        "precio": 690
    },
    "413122001": {
        "nombre": "CHALECO CALAFATE H.ROMBOS",
        "precio": 490
    },
    "413128001": {
        "nombre": "CHALECO PICO ( CANELON FINO)",
        "precio": 19900
    },
    "421134007": {
        "nombre": "ZAPATO INCA",
        "precio": 6620
    },
    "421134101": {
        "nombre": "MOCASIN CHALTEN",
        "precio": 19900
    },
    "421134102": {
        "nombre": "ZAPATO CHALTEN NAUTICO",
        "precio": 6520
    },
    "424134000": {
        "nombre": "BOTA CHOS MALAL CUERO USX.",
        "precio": 17900
    },
    "424134002": {
        "nombre": "BOTA HUERQUEN H. CUERO",
        "precio": 30500
    },
    "424134006": {
        "nombre": "ZAPATILLA CARAHUNCO CUERO NOBUCK ENGRASADO",
        "precio": 6240
    },
    "424134007": {
        "nombre": "MOCASIN MONTECARLO (CON BASE TIPO ZAPATILLA)",
        "precio": 6580
    },
    "424134008": {
        "nombre": "ZAPATO GUARANI (PRUSIANO)",
        "precio": 9990
    },
    "424134009": {
        "nombre": "MOCASIN OBERA ( TIPO ALPARGATA)",
        "precio": 11900
    },
    "424134101": {
        "nombre": "MOCASIN CHALTEN",
        "precio": 19900
    },
    "811106005": {
        "nombre": "SWEATER BOSSA MUJER PUNTO SANTA CLARA",
        "precio": 2380
    },
    "811106006": {
        "nombre": "NUEVO PALPALA",
        "precio": 1950
    },
    "811106007": {
        "nombre": "SWEATER BELLA VISTA",
        "precio": 41900
    },
    "811106008": {
        "nombre": "POLERON MUJER",
        "precio": 2220
    },
    "811106009": {
        "nombre": "SWEATER MARITA",
        "precio": 2120
    },
    "811106261": {
        "nombre": "SACO ANTONIA",
        "precio": 64400
    },
    "811106262": {
        "nombre": "POLERA ANTONIA",
        "precio": 54200
    },
    "811106205": {
        "nombre": "SACON ARCOS",
        "precio": 27790
    },
    "811106206": {
        "nombre": "SACO ARIAS",
        "precio": 71900
    },
    "811106207": {
        "nombre": "BOSA AUSTRIA COMBINADO",
        "precio": 24390
    },
    "811106208": {
        "nombre": "POLERON CALDERON",
        "precio": 78500
    },
    "811106209": {
        "nombre": "CARDIGAN CARACAS RAYADO",
        "precio": 27240
    },
    "811106210": {
        "nombre": "CARDIGAN CARACAS LISO",
        "precio": 27240
    },
    "811106211": {
        "nombre": "POLERA ABALOS",
        "precio": 82500
    },
    "811122029": {
        "nombre": "SWEATER CADENA",
        "precio": 1440
    },
    "811122030": {
        "nombre": "SACO SIERRA MUJER",
        "precio": 71500
    },
    "811122045": {
        "nombre": "PONCHO CARDON",
        "precio": 3040
    },
    "811122121": {
        "nombre": "SACO ESPERANZA CALADO",
        "precio": 46600
    },
    "811122122": {
        "nombre": "EV FATIMA CALADO",
        "precio": 18030
    },
    "811122123": {
        "nombre": "MUSCULOSA PALMEIRAS MORLEY",
        "precio": 18000
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "811122124": {
        "nombre": "EV RETA MANGA ANCHA",
        "precio": 15120
    },
    "811122125": {
        "nombre": "EV MONTE CALADO CUELLO APLICADO",
        "precio": 22900
    },
<<<<<<< HEAD
    "811122045": {
        "nombre": "PONCHO CARDON",
        "precio": 3040
    },
    "811122202": {
        "nombre": "SACO MARIANA",
        "precio": 50900
=======
    "811122098": {
        "nombre": "MANGA MORLEY VERANO",
        "precio": 34900
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "811122203": {
        "nombre": "SWEATER ALINA",
        "precio": 65200
    },
    "811122204": {
        "nombre": "SWEATER SANTA INES",
        "precio": 72500
    },
    "811122205": {
        "nombre": "SWEATER RAYADO",
        "precio": 33100
    },
    "811122285": {
        "nombre": "SWEATER PUNA",
        "precio": 69000
    },
    "811122299": {
        "nombre": "SWEATER LURANA",
        "precio": 79000
    },
    "811122300": {
        "nombre": "SWEATER AMAICHA",
        "precio": 84500
    },
    "811122100": {
        "nombre": "IRUYA COMBINADO",
        "precio": 10280
    },
    "811122202": {
        "nombre": "SACO MARIANA",
        "precio": 50900
    },
    "811122301": {
        "nombre": "RUANA MAITA",
        "precio": 99500
    },
    "411540005": {
        "nombre": "SWEATER RIO GRANDE",
        "precio": 95600
    },
<<<<<<< HEAD
    "411539001": {
        "nombre": "SWEATER ACONQUIJA H. 1/2CIERRE ALG/LANA",
        "precio": 79500
    },
    "411540001": {
        "nombre": "SWEATER MERCEDARIO H. V ALG./LANA",
        "precio": 66500
    },
    "411514006": {
        "nombre": "SWEATER SALINAS",
        "precio": 9900
    },
    "411135000": {
        "nombre": "SWEATER ACONCAGUA",
        "precio": 99000
    },
    "411135002": {
        "nombre": "CUELLO REDONDO PERICO HOMBRE",
        "precio": 3240
    },
    "411135004": {
        "nombre": "SWEATER POLICIAL URBANO",
        "precio": 34560
    },
    "411135005": {
        "nombre": "CUELLO SMOKING MANANTIALES",
        "precio": 16200
    },
    "411135006": {
        "nombre": "CUELLO SMOKING ESPARZA",
        "precio": 67800
    },
    "411135017": {
        "nombre": "SWEATER CHACO",
        "precio": 72900
    },
    "411514107": {
        "nombre": "CHALECO CONDARCO",
        "precio": 66500
    },
    "411514111": {
        "nombre": "SWEATER MOLINO",
        "precio": 78000
    },
    "411514112": {
        "nombre": "SWEATER TAFÍ",
        "precio": 82500
    },
    "412122202": {
        "nombre": "SWETER NEUQUEN ESCOTE EN V",
        "precio": 72000
    },
    "413106000": {
        "nombre": "CAMPERA TRELEW H.MATELASEE",
        "precio": 144500
    },
    "413106001": {
        "nombre": "CHALECO CHALTEN H.ROMBOS",
        "precio": 650
    },
    "413106003": {
        "nombre": "CHALECO TRELEW H.MATELASEE",
        "precio": 112000
    },
    "413106014": {
        "nombre": "CHALECO ALTA MONTAÑA (POLO)",
        "precio": 119700
    },
    "413106015": {
        "nombre": "CAMPERA ALTA MONTAÑA (POLO)",
        "precio": 22320
    },
    "413128001": {
        "nombre": "CHALECO PICO ( CANELON FINO)",
        "precio": 19900
    },
    "421134007": {
        "nombre": "ZAPATO INCA",
        "precio": 6620
    },
    "421134101": {
        "nombre": "MOCASIN CHALTEN",
        "precio": 19900
    },
    "421134102": {
        "nombre": "ZAPATO CHALTEN NAUTICO",
        "precio": 6520
    },
    "412134102": {
        "nombre": "ZAPATO CHALTEN",
        "precio": 19900
    },
    "424134000": {
        "nombre": "BOTA CHOS MALAL CUERO USX.",
        "precio": 17900
    },
    "424134002": {
        "nombre": "BOTA HUERQUEN H. CUERO",
        "precio": 30500
    },
    "424134006": {
        "nombre": "ZAPATILLA CARAHUNCO CUERO NOBUCK ENGRASADO",
        "precio": 6240
    },
    "424134007": {
        "nombre": "MOCASIN MONTECARLO (CON BASE TIPO ZAPATILLA)",
        "precio": 6580
    },
    "424134008": {
        "nombre": "ZAPATO GUARANI (PRUSIANO)",
        "precio": 9990
    },
    "424134009": {
        "nombre": "MOCASIN OBERA ( TIPO ALPARGATA)",
        "precio": 11900
    },
    "424134101": {
        "nombre": "MOCASIN CHALTEN",
        "precio": 19900
    },
    "413109001": {
        "nombre": "PARKA ROBLEDO C/CAPUCHA TRUCKER",
        "precio": 3400
    },
    "413122000": {
        "nombre": "SWEATER V CALAFATE H.ROMBOS",
        "precio": 690
    },
    "413122001": {
        "nombre": "CHALECO CALAFATE H.ROMBOS",
        "precio": 490
=======
    "813106026": {
        "nombre": "CAMPERA MAINQUE MORLEY MUJER",
        "precio": 7800
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "813106000": {
        "nombre": "CAMPERA ANGOSTURA M.MATELASEE",
        "precio": 106500
    },
<<<<<<< HEAD
    "413106004": {
        "nombre": "CHALECO TRONADOR H. MATELASEE C/POLAR",
        "precio": 112000
    },
    "413106005": {
        "nombre": "CAMPERA TRONADOR H. MATELASEE C/POLAR",
        "precio": 6150
    },
    "413106006": {
        "nombre": "CHALECO CATEDRAL H. MATELASEE C/TAFETA",
        "precio": 9900
    },
    "413106007": {
        "nombre": "CHALECO  LAUREL HOMBRE CANELON ANCHO",
        "precio": 11300
    },
    "413106008": {
        "nombre": "CAMPERA TILO HOMBRE CANELON ANCHO",
        "precio": 13900
    },
    "413106009": {
        "nombre": "CHALECO MAIMARA",
        "precio": 3500
    },
    "413106013": {
        "nombre": "CHALECO VALLE GRANDE VERANO HOMBRE",
        "precio": 112000
    },
=======
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "813106001": {
        "nombre": "CHALECO ANGOSTURA M.MATELASEE",
        "precio": 87500
    },
    "813106008": {
        "nombre": "CAMPERA TRONADOR M. MATELASEE C/POLAR",
        "precio": 4940
    },
<<<<<<< HEAD
    "813106026": {
        "nombre": "CAMPERA MAINQUE MORLEY MUJER",
        "precio": 7800
=======
    "813106011": {
        "nombre": "CAMPERA TECA MODELO POLO MUJER",
        "precio": 15600
    },
    "813128003": {
        "nombre": "CHALECO MONTE (MUJER)",
        "precio": 2498
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "812122201": {
        "nombre": "SWEATER SANTA ROSA M. RAYADO",
        "precio": 920
    },
    "812122202": {
        "nombre": "SWEATER SANTA ROSA M LISO",
        "precio": 2650
    },
<<<<<<< HEAD
    "813106002": {
        "nombre": "CHALECO ANGOSTURA M.MATELASEE",
        "precio": 20720
    },
    "813106007": {
        "nombre": "CHALECO TRONADOR M. MATELASEADO",
        "precio": 75000
    },
    "811540006": {
        "nombre": "SWEATER LAS GRUTAS",
        "precio": 87000
    },
    "811540007": {
        "nombre": "CHALECO SIERRA GRANDE",
        "precio": 71000
    },
    "811540008": {
        "nombre": "PONCHO RAWSON",
        "precio": 98500
    },
=======
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "811135000": {
        "nombre": "PONCHO ZAPLA",
        "precio": 37000
    },
    "811154005": {
        "nombre": "SAQUITO LENGA",
        "precio": 4560
    },
    "811154006": {
        "nombre": "SWETER SARA",
        "precio": 1070
    },
    "811152002": {
        "nombre": "SWEATER CERRILLOS",
        "precio": 3220
    },
    "811152003": {
        "nombre": "SACO GUACHIPAS",
        "precio": 2590
    },
    "811152004": {
        "nombre": "SWEATER IRUYA",
        "precio": 71500
    },
    "212500001": {
        "nombre": "BOMBACHA LISA DENIM HOMBRE",
        "precio": 59000
    },
    "212518001M": {
        "nombre": "BOMBACHA RIPSTOP",
        "precio": 48500
    },
<<<<<<< HEAD
    "113106104": {
        "nombre": "CAMPERA BAJO CERO",
        "precio": 201000
=======
    "111138003": {
        "nombre": "CHOMBA M/CORTA  (MICRO PIQUE PESCO H.)",
        "precio": 30000
    },
    "111140000": {
        "nombre": "REMERA CUELLO REDONDO BASICA M/C H.",
        "precio": 20000
    },
    "211105507": {
        "nombre": "CHALECO CANVAS",
        "precio": 67000
    },
    "111104000": {
        "nombre": "CAMISA DE TRABAJO H.M/L DENIM",
        "precio": 52000
    },
    "111104001": {
        "nombre": "MAMELUCO MANGA RANGLAN H.DENIM",
        "precio": 64000
    },
    "11111001M": {
        "nombre": "CAMISA DE TRABAJO H.M/L",
        "precio": 34500
    },
    "312506001": {
        "nombre": "PANTALÓN CARGO ELASTIZADO",
        "precio": 63000
    },
    "31250601M": {
        "nombre": "PANTALÓN CARGO ELASTIZADO JOSE",
        "precio": 72500
    },
    "31217001M": {
        "nombre": "PANTALÓN CARGO CAZADOR II",
        "precio": 57500
    },
    "31233001A": {
        "nombre": "BERMUDA CARGO HOMBRE",
        "precio": 48500
    },
    "31233001M": {
        "nombre": "BERMUDA CARGO HOMBRE",
        "precio": 53000
    },
    "31233002M": {
        "nombre": "BERMUDA CARGO FIT ELASTIZADA",
        "precio": 58500
    },
    "21224001M": {
        "nombre": "BOMBACHA ALFORZADA HOMBRE",
        "precio": 49000
    },
    "21228001A": {
        "nombre": "BOMBACHA LISA HOMBRE",
        "precio": 900
    },
    "21228001M": {
        "nombre": "BOMBACHA LISA HOMBRE",
        "precio": 43500
    },
    "211173508": {
        "nombre": "CAMISA AVENTURA PAPPER",
        "precio": 53000
    },
    "811152005": {
        "nombre": "SWEATER IRUYA RAYADO",
        "precio": 71500
    },
    "811168001": {
        "nombre": "SWEATER COLOME FLAMA",
        "precio": 3070
    },
    "811514106": {
        "nombre": "SWEATER ARROYO OCHOS",
        "precio": 6960
    },
    "811514107": {
        "nombre": "RUANA BELTRAN OCHOS",
        "precio": 103500
    },
    "811520129": {
        "nombre": "SWEATER UQUÍA Bosa",
        "precio": 61500
    },
    "811520015": {
        "nombre": "SWEATER FUNES M-C",
        "precio": 3180
    },
    "811520016": {
        "nombre": "SWEATER LA ISLITA EV",
        "precio": 4220
    },
    "811520017": {
        "nombre": "SWEATER LA BARRA",
        "precio": 68000
    },
    "811520018": {
        "nombre": "SACO LARGO PURMAMARCA CON BOLSILLOS",
        "precio": 47000
    },
    "811520019": {
        "nombre": "SAQUITO CARNAVAL CON VOLADITO",
        "precio": 3660
    },
    "811540002": {
        "nombre": "CARDIGAN HUMAHUACA M. ALG./LANA",
        "precio": 71000
    },
    "811540008": {
        "nombre": "PONCHO RAWSON",
        "precio": 98500
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "212105520": {
        "nombre": "PANTALÓN CARGO FIT CAMUFLADO",
        "precio": 67500
    },
<<<<<<< HEAD
    "32170002M": {
        "nombre": "PANTALÓN CARGO RIPSTOP",
        "precio": 66000
=======
    "813106018": {
        "nombre": "CHALECO LA POMA  VERANO MUJER",
        "precio": 2990
    },
    "813106023": {
        "nombre": "CHALECO CACHI MORLEY",
        "precio": 107700
    },
    "911540000": {
        "nombre": "SAQUITO LIMONERO",
        "precio": 1770
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "811122325": {
        "nombre": "SWEATER  VICTORIA",
        "precio": 108000
    },
    "811122326": {
        "nombre": "SACO SANTA ROSA",
        "precio": 81500
    },
    "813106091": {
        "nombre": "CHALECO GAIMAN",
        "precio": 152000
    },
    "400122248": {
        "nombre": "SWEATER MERCEDARIO BOSA",
        "precio": 66500
    },
    "U41135000": {
        "nombre": "GORRO OCHOS",
        "precio": 13500
    },
    "U41135001": {
        "nombre": "GORRO ARROZ",
        "precio": 13500
    },
    "U42135002": {
        "nombre": "BUFANDO OCHOS",
        "precio": 26800
    },
    "U42135003": {
        "nombre": "BUFANDA TRENZA",
        "precio": 26800
    },
<<<<<<< HEAD
    "411106001": {
        "nombre": "BOSSA RULITO",
        "precio": 9900
    },
    "411106002": {
        "nombre": "CUELLO ALTO CON BOTON",
        "precio": 2940
    },
    "411106003": {
        "nombre": "SWEATER POLICIAL",
        "precio": 107500
=======
    "824134009": {
        "nombre": "SANDALIA CONFORT SAVIA",
        "precio": 4500
    },
    "824134010": {
        "nombre": "SANDALIA TERRENO ( BIRKEN BAJA CRUZADA)",
        "precio": 2760
    },
    "824134011": {
        "nombre": "SANDALIA PAIS ( BIRKEN BAJA)",
        "precio": 1900
    },
    "824134012": {
        "nombre": "SANDALIA FRANCISCANA",
        "precio": 21290
    },
    "824134103": {
        "nombre": "SANDALIA LA VIÑA",
        "precio": 2620
    },
    "824134104": {
        "nombre": "SANDALIA CONCEPCION",
        "precio": 3230
    },
    "821134109": {
        "nombre": "BOTINETA CASABINDO",
        "precio": 9900
    },
    "813107000": {
        "nombre": "CAMPERA LOMAS M",
        "precio": 1800
    },
    "811122325": {
        "nombre": "SWEATER  VICTORIA",
        "precio": 108000
    },
    "811122326": {
        "nombre": "SACO SANTA ROSA",
        "precio": 81500
    },
    "813106091": {
        "nombre": "CHALECO GAIMAN",
        "precio": 152000
    },
    "400122248": {
        "nombre": "SWEATER MERCEDARIO BOSA",
        "precio": 66500
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "411106008": {
        "nombre": "BOSA GALVAN",
        "precio": 84500
    },
    "411122000": {
        "nombre": "SWEATER POCITOS",
        "precio": 20000
    },
    "411122008": {
        "nombre": "CAMPERA POMA CON CIERRE",
        "precio": 98500
    },
    "411122010": {
        "nombre": "SWEATER PUEBLO CUELLO CONTRATONO",
        "precio": 960
    },
    "411122011": {
        "nombre": "CAMPERA FRONDA",
        "precio": 2660
    },
    "411122012": {
        "nombre": "SWEATER SIERRA ESC V",
        "precio": 20000
    },
    "411122024": {
        "nombre": "SWEATER SAN CARLOS MEDIO CIERRE",
        "precio": 87000
    },
    "411122059": {
        "nombre": "CAMPERA SAN CARLOS",
        "precio": 100000
    },
    "411122162": {
        "nombre": "SWEATER CENTENERA Bosa",
        "precio": 51100
    },
    "411122163": {
        "nombre": "SWEATER SAN IGNACIO",
        "precio": 97500
    },
    "411122164": {
        "nombre": "SWEATER SAN ESTEBAN",
        "precio": 33100
    },
    "411122165": {
        "nombre": "SWEATER SAN FELIPE",
        "precio": 31900
    },
    "411122166": {
        "nombre": "CHALECO CONDARCO",
        "precio": 69000
    },
    "411122167": {
        "nombre": "SWEATER NEUQUEN BOSA",
        "precio": 72000
    },
    "411122084": {
        "nombre": "SWEATER ACONCAGUA VERANO",
        "precio": 19000
    },
    "411122073": {
        "nombre": "SWEATER NEUQUEN MOLINADO",
        "precio": 21550
    },
    "411122074": {
        "nombre": "SWEATER BOSA TORREON",
        "precio": 13200
    },
    "411122075": {
        "nombre": "CUELLO SMOKING",
        "precio": 6600
    },
    "411122056": {
        "nombre": "SWEATER SAN FRANCISCO",
        "precio": 33800
    },
    "411122103": {
        "nombre": "BOSA RAYADO",
        "precio": 20000
    },
    "411122121": {
        "nombre": "CAMPERA LA PAMPA",
        "precio": 128500
    },
    "411122191": {
        "nombre": "CAMPERA ACONQUIJA",
        "precio": 87500
    },
    "411122146": {
        "nombre": "BOSA OLIVO",
        "precio": 51100
    },
    "411122147": {
        "nombre": "BOSA CLAROMECO",
        "precio": 20000
    },
    "411122148": {
        "nombre": "BOSA PINAR",
        "precio": 65200
    },
    "411122226": {
        "nombre": "SWEATER BUENOS AIRES",
        "precio": 70500
    },
    "411122211": {
        "nombre": "SWEATER ACONCAGUA LISO",
        "precio": 90000
    },
    "811106005": {
        "nombre": "SWEATER BOSSA MUJER PUNTO SANTA CLARA",
        "precio": 2380
    },
    "811106006": {
        "nombre": "NUEVO PALPALA",
        "precio": 1950
    },
    "811106007": {
        "nombre": "SWEATER BELLA VISTA",
        "precio": 41900
    },
    "811106008": {
        "nombre": "POLERON MUJER",
        "precio": 2220
    },
    "811106009": {
        "nombre": "SWEATER MARITA",
        "precio": 2120
    },
    "811106205": {
        "nombre": "SACON ARCOS",
        "precio": 27790
    },
    "811106206": {
        "nombre": "SACO ARIAS",
        "precio": 71900
    },
    "811106207": {
        "nombre": "BOSA AUSTRIA COMBINADO",
        "precio": 24390
    },
    "811106208": {
        "nombre": "POLERON CALDERON",
        "precio": 78500
    },
    "811106209": {
        "nombre": "CARDIGAN CARACAS RAYADO",
        "precio": 27240
    },
    "811106210": {
        "nombre": "CARDIGAN CARACAS LISO",
        "precio": 27240
    },
    "811106211": {
        "nombre": "POLERA ABALOS",
        "precio": 82500
    },
    "811106261": {
        "nombre": "SACO ANTONIA",
        "precio": 64400
    },
    "811106262": {
        "nombre": "POLERA ANTONIA",
        "precio": 54200
    },
    "811122029": {
        "nombre": "SWEATER CADENA",
        "precio": 1440
    },
    "811122030": {
        "nombre": "SACO SIERRA MUJER",
        "precio": 71500
    },
    "811122121": {
        "nombre": "SACO ESPERANZA CALADO",
        "precio": 46600
    },
    "811122122": {
        "nombre": "EV FATIMA CALADO",
        "precio": 18030
    },
    "811122123": {
        "nombre": "MUSCULOSA PALMEIRAS MORLEY",
        "precio": 18000
    },
    "31233001A": {
        "nombre": "BERMUDA CARGO HOMBRE",
        "precio": 48500
    },
    "31233001M": {
        "nombre": "BERMUDA CARGO HOMBRE",
        "precio": 53000
    },
    "31233002M": {
        "nombre": "BERMUDA CARGO FIT ELASTIZADA",
        "precio": 58500
    },
    "21224001M": {
        "nombre": "BOMBACHA ALFORZADA HOMBRE",
        "precio": 49000
    },
    "21228001A": {
        "nombre": "BOMBACHA LISA HOMBRE",
        "precio": 900
    },
    "21228001M": {
        "nombre": "BOMBACHA LISA HOMBRE",
        "precio": 43500
    },
    "211173508": {
        "nombre": "CAMISA AVENTURA PAPPER",
        "precio": 53000
    },
    "811152005": {
        "nombre": "SWEATER IRUYA RAYADO",
        "precio": 71500
    },
    "811154005": {
        "nombre": "SAQUITO LENGA",
        "precio": 4560
    },
    "811154006": {
        "nombre": "SWETER SARA",
        "precio": 1070
    },
    "811166065": {
        "nombre": "REMERA DELFINA",
        "precio": 59000
    },
<<<<<<< HEAD
    "912122027": {
        "nombre": "PANTALÓN CEREZO",
        "precio": 64500
    },
    "412122216": {
        "nombre": "BERMUDA ANDES CARGO",
        "precio": 82000
    },
    "812122229": {
        "nombre": "PANTALÓN CUMBRES RECTO BULL",
        "precio": 91000
    },
    "U11122002": {
        "nombre": "CAMPERA CLASICA",
        "precio": 170000
    },
    "412104014": {
        "nombre": "PANTALÓN ANDES",
        "precio": 115000
    },
    "412529003": {
        "nombre": "PANTALÓN MOLINO",
        "precio": 131000
    },
    "412529004": {
        "nombre": "PANTALÓN DOMINGO",
        "precio": 124000
    },
    "812104001": {
        "nombre": "PANTALÓN CHALTEN",
        "precio": 115000
    },
    "812104002": {
        "nombre": "PANTALÓN CALAFATE",
        "precio": 129000
    },
    "812529019": {
        "nombre": "PANTALÓN ACONCAGUA",
        "precio": 122000
    },
    "812542001": {
        "nombre": "PANTALÓN PAMPA",
        "precio": 115000
    },
    "812541005": {
        "nombre": "PANTALON CRESPITA",
        "precio": 79500
    },
    "412541017": {
        "nombre": "PANTALON CRESPÓN",
        "precio": 81500
    },
    "412501001": {
        "nombre": "PANTALON NAVARRO",
        "precio": 110500
    },
    "412501002": {
        "nombre": "BERMUDA NAVARRO",
        "precio": 101000
    },
    "812104004": {
        "nombre": "BERMUDA ALAMEDA",
        "precio": 87500
    },
    "812104005": {
        "nombre": "PANTALON VERBENA",
        "precio": 122000
    },
    "812501003": {
        "nombre": "BERMUDA IRIS",
        "precio": 92000
    },
    "882171003": {
        "nombre": "BOLSO VERANO",
        "precio": 6240
    },
    "912122014": {
        "nombre": "BOMBACHA ZELAYA DENIM",
        "precio": 56500
=======
    "U42135002": {
        "nombre": "BUFANDO OCHOS",
        "precio": 26800
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "912122015": {
        "nombre": "PANTALÓN NARANJO",
        "precio": 83000
    },
<<<<<<< HEAD
    "912122016": {
        "nombre": "PANTALÓN LIMA CARGO",
        "precio": 78000
    },
    "912181507": {
        "nombre": "PANTALÓN NENA DELFINA GABARDINA",
        "precio": 7920
    },
    "912181508": {
        "nombre": "PANTALÓN NENE VICENTE GABARDINA",
        "precio": 40900
=======
    "911122196": {
        "nombre": "VESTIDO ISABELA",
        "precio": 52900
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "912122009": {
        "nombre": "BOMBACHA ZELAYA INFANTIL DENIM",
        "precio": 3240
    },
    "912500007": {
        "nombre": "JARDINERO TILO DENIM",
        "precio": 133500
    },
    "912500009": {
        "nombre": "PANTALÓN NARANJO RAYADO",
        "precio": 55000
    },
    "912500003": {
        "nombre": "PANTALÓN MANZANARES ANGOSTO",
        "precio": 47000
    },
    "912506015": {
        "nombre": "PANTALÓN LIMONERO",
        "precio": 45800
    },
    "912506016": {
        "nombre": "PANTALÓN ALBARIñO",
        "precio": 21000
    },
    "912506017": {
        "nombre": "PANTALÓN BRUNO CHINO",
        "precio": 66500
    },
<<<<<<< HEAD
    "812533004": {
        "nombre": "PANTALÓN LA MERCED",
        "precio": 2810
=======
    "U42135003": {
        "nombre": "BUFANDA TRENZA",
        "precio": 26800
    },
    "U41135000": {
        "nombre": "GORRO OCHOS",
        "precio": 13500
    },
    "U41135001": {
        "nombre": "GORRO ARROZ",
        "precio": 13500
    },
    "882171003": {
        "nombre": "BOLSO VERANO",
        "precio": 6240
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "912101012": {
        "nombre": "BOMBACHA ZELAYA",
        "precio": 54000
    },
<<<<<<< HEAD
    "912101013": {
        "nombre": "BOMBACHA GABARDINA NIÑO  OLIVERA",
        "precio": 0
    },
    "911122196": {
        "nombre": "VESTIDO ISABELA",
        "precio": 52900
    },
    "811529000": {
        "nombre": "CAMPERA DEFLECADA",
        "precio": 47900
=======
    "912181507": {
        "nombre": "PANTALÓN NENA DELFINA GABARDINA",
        "precio": 7920
    },
    "912181508": {
        "nombre": "PANTALÓN NENE VICENTE GABARDINA",
        "precio": 40900
    },
    "912122014": {
        "nombre": "BOMBACHA ZELAYA DENIM",
        "precio": 56500
    },
    "912122015": {
        "nombre": "PANTALÓN NARANJO",
        "precio": 83000
    },
    "912122016": {
        "nombre": "PANTALÓN LIMA CARGO",
        "precio": 78000
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "812101006": {
        "nombre": "PANTALÓN SAUCE GABARDINA",
        "precio": 92000
    },
    "812101007": {
        "nombre": "PANTALÓN ANDINA GABARDINA",
        "precio": 99000
    },
    "812101008": {
        "nombre": "PANTALÓN SENDERO ANCHO",
        "precio": 82000
    },
    "812101009": {
        "nombre": "SHORT LIRIO",
        "precio": 70000
    },
    "812101010": {
        "nombre": "BERMUDA SAUCE GABARDINA",
        "precio": 70000
    },
<<<<<<< HEAD
    "812104000": {
        "nombre": "PANTALÓN CATALINA RELAJADO",
        "precio": 86000
=======
    "811529000": {
        "nombre": "CAMPERA DEFLECADA",
        "precio": 47900
    },
    "812112101": {
        "nombre": "PANT. SANTINA CLASICO M.",
        "precio": 1670
    },
    "812112506": {
        "nombre": "PANT. CANDELARIA M.",
        "precio": 6820
    },
    "812122210": {
        "nombre": "PANTALÓN BLANCA",
        "precio": 78200
    },
    "812122211": {
        "nombre": "BOMBACHA MARTINA FLOR ANGOSTA",
        "precio": 98000
    },
    "812122212": {
        "nombre": "BERMUDA MARGARITA",
        "precio": 67000
    },
    "812122213": {
        "nombre": "BERMUDA SALTO",
        "precio": 73000
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "812122003": {
        "nombre": "PANTALÓN JACINTA AMPLIO",
        "precio": 25440
    },
    "812122004": {
        "nombre": "BOMBACHA MACACHA ANGOSTA",
        "precio": 67200
    },
    "812122011": {
        "nombre": "PANTALÓN JACINTA GABARDINA LIVIANA",
        "precio": 41000
    },
    "812122012": {
        "nombre": "BOMBACHA  CARDENAL     DENIM LIV",
        "precio": 5760
    },
    "812122013": {
        "nombre": "SHORT  PAMPA",
        "precio": 64100
    },
    "812122014": {
        "nombre": "BERMUDA PRADO",
        "precio": 4880
    },
    "812122015": {
        "nombre": "PANTALÓN DELTA RELAJADO",
        "precio": 80600
    },
    "812122016": {
        "nombre": "PANTALÓN LIBERTAD",
        "precio": 16680
    },
    "812122017": {
        "nombre": "PANTALÓN CHECA CAPRI",
        "precio": 59300
    },
    "812122018": {
        "nombre": "BERMUDA POCITOS",
        "precio": 14640
    },
    "812104000": {
        "nombre": "PANTALÓN CATALINA RELAJADO",
        "precio": 86000
    },
    "812122215": {
        "nombre": "PANTALÓN MARGARITA",
        "precio": 82000
    },
<<<<<<< HEAD
    "812506000": {
        "nombre": "PANTALÓN CANDELARIA ANGOSTO",
        "precio": 96500
=======
    "812122224": {
        "nombre": "PANTALÓN CARGO MONTE",
        "precio": 108000
    },
    "812122225": {
        "nombre": "BOMBACHA MARTINA DENIM",
        "precio": 119500
    },
    "812122226": {
        "nombre": "BOMBACHA CARGO",
        "precio": 115000
    },
    "812122228": {
        "nombre": "BERMUDA SAUCE DENIM",
        "precio": 74400
    },
    "812124001": {
        "nombre": "PANTALÓN NINA RECTO DESFLECADO",
        "precio": 59000
    },
    "812124005": {
        "nombre": "PANTALÓN MAGDALENA CARGO",
        "precio": 81000
    },
    "812124007": {
        "nombre": "BOMBACHA MORA",
        "precio": 74000
    },
    "812506000": {
        "nombre": "PANTALÓN CANDELARIA ANGOSTO",
        "precio": 96500
    },
    "812124002": {
        "nombre": "PANTALÓN EMMA CINTURA ALTA",
        "precio": 25680
    },
    "812124003": {
        "nombre": "PANTALÓN DONA CARGO",
        "precio": 97000
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "812506001": {
        "nombre": "PANTALÓN ALBARIZA ANGOSTO",
        "precio": 71500
    },
    "812506002": {
        "nombre": "PANT. ALBARIZA M. C/PUÑO TEJIDO",
        "precio": 66000
    },
    "812506003": {
        "nombre": "PANT. ALBARIZA M. GABARDINA",
        "precio": 13440
    },
    "812506004": {
        "nombre": "PANTALÓN SERENA OXFORD M.",
        "precio": 30300
    },
    "812506005": {
        "nombre": "PANTALÓN 5 BOLS ALBARIZA GBRD / LYCR",
        "precio": 1035
    },
    "812506006": {
        "nombre": "PANTALÓN CLARA CON RECORTE",
        "precio": 1090
    },
    "812506007": {
        "nombre": "CAPRI DESFLECADO",
        "precio": 18900
    },
    "812506009": {
        "nombre": "PANTALÓN SANTA ROSA ANGOSTO",
        "precio": 64000
    },
    "812506010": {
        "nombre": "PANTALÓN MEDRANO ANGOSTO",
        "precio": 20400
    },
    "812506011": {
        "nombre": "PANTALÓN DE LA CRUZ FANTASIA",
        "precio": 19680
    },
    "812506012": {
        "nombre": "CAPRI AZUCENA",
        "precio": 16080
    },
    "812506013": {
        "nombre": "PANTALÓN JAZMIN SEMIOXFORD",
        "precio": 81000
    },
    "812506014": {
        "nombre": "POLLERA USPALLATA GABARDINA",
        "precio": 17280
    },
    "812506015": {
        "nombre": "PANT. COLONIA GABRDINA C/LYCRA",
        "precio": 19900
    },
    "812506016": {
        "nombre": "PANTALÓN MEDRANO ANGOSTO",
        "precio": 58700
    },
    "812506018": {
        "nombre": "BERMUDA JAVIERA  ANGOSTA",
        "precio": 16800
    },
    "812506019": {
        "nombre": "PANTALÓN CHECA GABARDINA",
        "precio": 62900
    },
    "812506020": {
        "nombre": "BERMUDA CAYETANA",
        "precio": 66000
    },
    "812506022": {
        "nombre": "PANTALÓN JACINTA GABARDINA LIVIANA",
        "precio": 35280
    },
    "812506023": {
        "nombre": "PANTALÓN EMILIA AMPLIO",
        "precio": 69400
    },
    "812506024": {
        "nombre": "PANTALÓN EMILIA AMPLIO",
        "precio": 75600
    },
    "812506026": {
        "nombre": "PANTALÓN MAGDALENA CARGO",
        "precio": 66800
    },
    "812506027": {
        "nombre": "BERMUDA BALLESTER",
        "precio": 39800
    },
    "812506028": {
        "nombre": "PANTALÓN VALLECITO MUY ANGOSTO",
        "precio": 67200
    },
<<<<<<< HEAD
    "812506030": {
        "nombre": "PANTALÓN ANTONIA AMPLIO",
        "precio": 80600
    },
=======
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "812545000": {
        "nombre": "PANTALÓN JAZMIN SEMIOXFORD",
        "precio": 81000
    },
<<<<<<< HEAD
    "812529007": {
        "nombre": "PANTALÓN SERENA OXFORD",
        "precio": 58500
    },
    "812529008": {
        "nombre": "PANTALÓN ALBARIZA ANGOSTO",
        "precio": 66500
=======
    "812182507": {
        "nombre": "PANTALÓN BARRACAS RECTO",
        "precio": 71500
    },
    "812500017": {
        "nombre": "CAPRI YABIRU GABARDINA C/ LYCRA",
        "precio": 57600
    },
    "812500050": {
        "nombre": "PANTALÓN EMILIA AMPLIO",
        "precio": 76100
    },
    "812500051": {
        "nombre": "CALZA DOLORES   DENIM / LYCR",
        "precio": 4060
    },
    "812500052": {
        "nombre": "POLLERA PANTALÓN CAMPIÑA",
        "precio": 4560
    },
    "812500053": {
        "nombre": "PANTALÓN ANTONIA AMPLIO",
        "precio": 86900
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "812545001": {
        "nombre": "SHORT AZUL PAIME",
        "precio": 9690
    },
    "812545002": {
        "nombre": "SHORT NEGRO VILLAFLOR",
        "precio": 9690
    },
<<<<<<< HEAD
    "812529009": {
        "nombre": "PANTALÓN ALBARIZA ANGOSTO",
        "precio": 64500
=======
    "812506030": {
        "nombre": "PANTALÓN ANTONIA AMPLIO",
        "precio": 80600
    },
    "812533004": {
        "nombre": "PANTALÓN LA MERCED",
        "precio": 2810
    },
    "812500054": {
        "nombre": "BOMBACHA MORA DENIM",
        "precio": 103500
    },
    "812500055": {
        "nombre": "PANTALÓN CUMBRE CORDEROY",
        "precio": 103500
    },
    "812500056": {
        "nombre": "PANTALÓN LLANURA DENIM",
        "precio": 78000
    },
    "812500057": {
        "nombre": "PANTALÓN SENDERO DENIM",
        "precio": 80500
    },
    "812500058": {
        "nombre": "PANTALÓN ONELLI",
        "precio": 103000
    },
    "812506035": {
        "nombre": "PANTALÓN SAUCE DENIM",
        "precio": 87500
    },
    "812506036": {
        "nombre": "PANTALÓN CUMBRE DENIM",
        "precio": 94500
    },
    "812506037": {
        "nombre": "PANTALÓN ANDINA DENIM",
        "precio": 94500
    },
    "812506038": {
        "nombre": "PANTALÓN TRIGAL",
        "precio": 86500
    },
    "812506039": {
        "nombre": "PANTALÓN SENDERO CORDEROY",
        "precio": 103500
    },
    "812506041": {
        "nombre": "PANTALÓN CARHUÉ",
        "precio": 96500
    },
    "812513000": {
        "nombre": "PANTALÓN TREVELIN ANGOSTO",
        "precio": 64200
    },
    "812525001": {
        "nombre": "PANTALÓN VALLECITO MUY ANGOSTO",
        "precio": 66500
    },
    "812525002": {
        "nombre": "PANTALÓN MEDRANO ANGOSTO",
        "precio": 64500
    },
    "812525003": {
        "nombre": "BERMUDA CANDELARIA M.",
        "precio": 13440
    },
    "812525004": {
        "nombre": "SHORT NUEVO  MARIELA",
        "precio": 9970
    },
    "812525005": {
        "nombre": "POLLERA JEAN USPALLATA 5 BOL LOCAL/ROTURAS",
        "precio": 16800
    },
    "812525006": {
        "nombre": "BERMUDA VALLE VERDE DEFLECADA",
        "precio": 1950
    },
    "812525007": {
        "nombre": "SHORT LOS LAURELES",
        "precio": 1880
    },
    "812525008": {
        "nombre": "PANTALÓN GAIMAN EMBARAZADA",
        "precio": 2760
    },
    "812525009": {
        "nombre": "PANT. LAMARQUE CELESTE CHUPIN",
        "precio": 15730
    },
    "812529007": {
        "nombre": "PANTALÓN SERENA OXFORD",
        "precio": 58500
    },
    "812529008": {
        "nombre": "PANTALÓN ALBARIZA ANGOSTO",
        "precio": 66500
    },
    "812529009": {
        "nombre": "PANTALÓN ALBARIZA ANGOSTO",
        "precio": 64500
    },
    "812529010": {
        "nombre": "PANT. CARMEN BOL. PLAQUE DENIM C/LYCRA",
        "precio": 2390
    },
    "812529011": {
        "nombre": "PANT. ALBARIZA DENIM COLOR",
        "precio": 19440
    },
    "812529012": {
        "nombre": "PANT CALZA   DOLORES             C/ ELAST",
        "precio": 14500
    },
    "812529013": {
        "nombre": "PESCADOR  DEFLECADO",
        "precio": 3300
    },
    "812529016": {
        "nombre": "PANTALÓN 5 BOLS ALBARIZA DEFLECADO",
        "precio": 1510
    },
    "812529017": {
        "nombre": "PANT. ALLEN AZUL CHUPIN      S/BOLS. BLACK C/LYCRA",
        "precio": 18900
    },
    "812529018": {
        "nombre": "PANTALÓN FELICITAS ANGOSTO",
        "precio": 68000
    },
    "812529101": {
        "nombre": "SHORT ALBARIZA M. DENIM C/LYCRA",
        "precio": 2500
    },
    "612282101": {
        "nombre": "BOMBACHA ALUMINE M.GABARDINA",
        "precio": 0
    },
    "612283101": {
        "nombre": "BOMBACHA CORONDA RECTA",
        "precio": 81500
    },
    "612102000": {
        "nombre": "BOMBACHA    ALUMINE       MUJER",
        "precio": 72700
    },
    "612124000": {
        "nombre": "BOMBACHA ALUMINE ANGOSTA",
        "precio": 96500
    },
    "612124002": {
        "nombre": "BOMBACHA MARTINA ANGOSTA",
        "precio": 115000
    },
    "612124003": {
        "nombre": "BOMBACHA MORA ANGOSTA",
        "precio": 68000
    },
    "599541000": {
        "nombre": "PANTALÓN CAPITAL INDUSTRIA",
        "precio": 66500
    },
    "412102000": {
        "nombre": "PANTALÓN TOMBO CORDEROY",
        "precio": 4350
    },
    "412112105": {
        "nombre": "PANTALÓN ARECO H.",
        "precio": 28680
    },
    "412506020": {
        "nombre": "PANTALÓN MONTECITOS CORDEROY",
        "precio": 111500
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "812529010": {
        "nombre": "PANT. CARMEN BOL. PLAQUE DENIM C/LYCRA",
        "precio": 2390
    },
    "812529011": {
        "nombre": "PANT. ALBARIZA DENIM COLOR",
        "precio": 19440
    },
    "812529012": {
        "nombre": "PANT CALZA   DOLORES             C/ ELAST",
        "precio": 14500
    },
    "812529013": {
        "nombre": "PESCADOR  DEFLECADO",
        "precio": 3300
    },
    "812529016": {
        "nombre": "PANTALÓN 5 BOLS ALBARIZA DEFLECADO",
        "precio": 1510
    },
    "812529017": {
        "nombre": "PANT. ALLEN AZUL CHUPIN      S/BOLS. BLACK C/LYCRA",
        "precio": 18900
    },
    "812529018": {
        "nombre": "PANTALÓN FELICITAS ANGOSTO",
        "precio": 68000
    },
    "812529101": {
        "nombre": "SHORT ALBARIZA M. DENIM C/LYCRA",
        "precio": 2500
    },
    "812182507": {
        "nombre": "PANTALÓN BARRACAS RECTO",
        "precio": 71500
    },
    "812500017": {
        "nombre": "CAPRI YABIRU GABARDINA C/ LYCRA",
        "precio": 57600
    },
    "812500050": {
        "nombre": "PANTALÓN EMILIA AMPLIO",
        "precio": 76100
    },
    "812500051": {
        "nombre": "CALZA DOLORES   DENIM / LYCR",
        "precio": 4060
    },
    "812500052": {
        "nombre": "POLLERA PANTALÓN CAMPIÑA",
        "precio": 4560
    },
    "812500053": {
        "nombre": "PANTALÓN ANTONIA AMPLIO",
        "precio": 86900
    },
    "812500054": {
        "nombre": "BOMBACHA MORA DENIM",
        "precio": 103500
    },
    "812500055": {
        "nombre": "PANTALÓN CUMBRE CORDEROY",
        "precio": 103500
    },
    "812500056": {
        "nombre": "PANTALÓN LLANURA DENIM",
        "precio": 78000
    },
    "812500057": {
        "nombre": "PANTALÓN SENDERO DENIM",
        "precio": 80500
    },
    "812500058": {
        "nombre": "PANTALÓN ONELLI",
        "precio": 103000
    },
    "812506035": {
        "nombre": "PANTALÓN SAUCE DENIM",
        "precio": 87500
    },
    "812506036": {
        "nombre": "PANTALÓN CUMBRE DENIM",
        "precio": 94500
    },
    "812506037": {
        "nombre": "PANTALÓN ANDINA DENIM",
        "precio": 94500
    },
    "812506038": {
        "nombre": "PANTALÓN TRIGAL",
        "precio": 86500
    },
    "812506039": {
        "nombre": "PANTALÓN SENDERO CORDEROY",
        "precio": 103500
    },
    "812506041": {
        "nombre": "PANTALÓN CARHUÉ",
        "precio": 96500
    },
    "812513000": {
        "nombre": "PANTALÓN TREVELIN ANGOSTO",
        "precio": 64200
    },
    "812124001": {
        "nombre": "PANTALÓN NINA RECTO DESFLECADO",
        "precio": 59000
    },
    "812124005": {
        "nombre": "PANTALÓN MAGDALENA CARGO",
        "precio": 81000
    },
    "812124007": {
        "nombre": "BOMBACHA MORA",
        "precio": 74000
    },
    "812122226": {
        "nombre": "BOMBACHA CARGO",
        "precio": 115000
    },
    "812122228": {
        "nombre": "BERMUDA SAUCE DENIM",
        "precio": 74400
    },
    "812525001": {
        "nombre": "PANTALÓN VALLECITO MUY ANGOSTO",
        "precio": 66500
    },
    "812124002": {
        "nombre": "PANTALÓN EMMA CINTURA ALTA",
        "precio": 25680
    },
    "812124003": {
        "nombre": "PANTALÓN DONA CARGO",
        "precio": 97000
    },
    "812525002": {
        "nombre": "PANTALÓN MEDRANO ANGOSTO",
        "precio": 64500
    },
    "812525003": {
        "nombre": "BERMUDA CANDELARIA M.",
        "precio": 13440
    },
    "812525004": {
        "nombre": "SHORT NUEVO  MARIELA",
        "precio": 9970
    },
    "812525005": {
        "nombre": "POLLERA JEAN USPALLATA 5 BOL LOCAL/ROTURAS",
        "precio": 16800
    },
    "812525006": {
        "nombre": "BERMUDA VALLE VERDE DEFLECADA",
        "precio": 1950
    },
    "812525007": {
        "nombre": "SHORT LOS LAURELES",
        "precio": 1880
    },
    "812525008": {
        "nombre": "PANTALÓN GAIMAN EMBARAZADA",
        "precio": 2760
    },
    "812525009": {
        "nombre": "PANT. LAMARQUE CELESTE CHUPIN",
        "precio": 15730
    },
    "412506020": {
        "nombre": "PANTALÓN MONTECITOS CORDEROY",
        "precio": 111500
    },
    "812122224": {
        "nombre": "PANTALÓN CARGO MONTE",
        "precio": 108000
    },
    "812122225": {
        "nombre": "BOMBACHA MARTINA DENIM",
        "precio": 119500
    },
    "412541013": {
        "nombre": "PANTALÓN ALVARO RECTO",
        "precio": 71500
    },
    "412541014": {
        "nombre": "PANTALÓN ALVARO H. DENIM C/LYCRA",
        "precio": 4660
    },
    "412541015": {
        "nombre": "PANTALÓN ROCA ANGOSTO",
        "precio": 78000
    },
    "412541016": {
        "nombre": "PANTALÓN ROCA DENIM C/LYCRA",
        "precio": 83000
    },
    "412541082": {
        "nombre": "PANTALÓN PEDRO ANGOSTO",
        "precio": 54900
    },
    "412541083": {
        "nombre": "PANTALÓN GERONIMO",
        "precio": 87600
    },
    "412542011": {
        "nombre": "PANTALÓN SANTOS",
        "precio": 51800
    },
    "412545000": {
        "nombre": "PANTALÓN SIMON MUY ANGOSTO",
        "precio": 80000
    },
    "412545001": {
        "nombre": "PANTALÓN ROMULO",
        "precio": 16200
    },
    "412545002": {
        "nombre": "PANTALÓN FELIPE ANGOSTO",
        "precio": 94500
<<<<<<< HEAD
    },
    "412122203": {
        "nombre": "BERMUDA MORON",
        "precio": 94500
    },
    "412122204": {
        "nombre": "BERMUDA FRONTERA CARGO",
        "precio": 72000
    },
    "412122205": {
        "nombre": "BERMUDA ALSINA",
        "precio": 77000
=======
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "412122208": {
        "nombre": "PANTALÓN CALDEN PINZADO",
        "precio": 91200
    },
    "412122209": {
        "nombre": "PANTALÓN CARPINTERO ROBLE",
        "precio": 131000
    },
    "412122210": {
        "nombre": "PANTALÓN CARGO ALGARROBO",
        "precio": 115000
    },
    "412122212": {
        "nombre": "BOMBACHA OLMO CARGO DENIM",
        "precio": 99990
    },
    "412123101": {
        "nombre": "PANTALÓN ALVARADO H.C/PINZAS",
        "precio": 18380
    },
    "412124000": {
        "nombre": "PANTALÓN BAHIA POPLIN",
        "precio": 59300
    },
    "412124001": {
        "nombre": "BERMUDA ROMERILLO RECTA",
        "precio": 83000
    },
    "412124002": {
        "nombre": "PANTALÓN ROMULO CANVAS",
        "precio": 15000
    },
    "412506012": {
        "nombre": "BOMBACHA ZENON",
        "precio": 101000
    },
    "412506015": {
        "nombre": "BOMBACHA ZENON corderoy",
        "precio": 116500
    },
    "412506016": {
        "nombre": "BOMBACHA ZENON ripstop",
        "precio": 105000
    },
    "412525002": {
        "nombre": "PANTALÓN BAHIA RECTO",
        "precio": 93000
    },
    "412525003": {
        "nombre": "BERMUDA POTRERILLOS RECTA",
        "precio": 62900
    },
    "412525004": {
        "nombre": "BERMUDA RAWSON RECTA",
        "precio": 80500
    },
    "412529002": {
        "nombre": "PANTALÓN SIMON 5 BOL DENIM ROTURA",
        "precio": 15600
    },
    "412529010": {
        "nombre": "PANTALÓN SANTOS H.DENIM C/LYCRA",
        "precio": 22900
    },
    "412533000": {
        "nombre": "PANTALÓN SANTOS",
        "precio": 13440
    },
    "412500050": {
        "nombre": "PANTALÓN HERRADURA ANGOSTO",
        "precio": 87000
    },
    "412529000": {
        "nombre": "BERMUDA TIMBÓ",
        "precio": 87500
    },
    "412529001": {
        "nombre": "PANTALÓN SANTOS 5 BOL DENIM",
        "precio": 80500
    },
    "412500051": {
        "nombre": "JOGGER HILARIO  DENIM",
        "precio": 82700
    },
    "412500052": {
        "nombre": "PANTALÓN ROCA ANGOSTO",
        "precio": 78000
    },
    "412500053": {
        "nombre": "PANTALÓN QUEBRACHO RECTO",
        "precio": 89500
    },
    "412500054": {
        "nombre": "PANTALÓN MATEO CARGO ANGOSTO",
        "precio": 99000
    },
    "412500055": {
        "nombre": "PANTALÓN ROCA CARGO ANGOSTO",
        "precio": 98000
    },
    "412500056": {
        "nombre": "PANTALÓN BOLIVAR CARGO CON PUñO",
        "precio": 99000
    },
    "412500057": {
        "nombre": "BOMBACHA ZENON",
        "precio": 108000
    },
    "412500058": {
        "nombre": "PANTALÓN ORIGEN",
        "precio": 96500
    },
    "412506000": {
        "nombre": "PANT. BAHIA H. GABARDINA",
        "precio": 8160
    },
    "412506001": {
        "nombre": "PANTALÓN BAHIA RECTO",
        "precio": 92000
    },
    "412506002": {
        "nombre": "PANTALÓN ARECO RECTO",
        "precio": 108000
    },
    "412506003": {
        "nombre": "PANTALÓN JUNIN CHINO CORTE AJUSTADO",
        "precio": 110500
    },
    "412506004": {
        "nombre": "PANTALÓN PERGAMINO 5 BOL CHUPIN",
        "precio": 19600
    },
    "412506005": {
        "nombre": "PANTALÓN ARENALES",
        "precio": 18900
    },
    "412506006": {
        "nombre": "PANTALÓN GERONIMO",
        "precio": 80700
    },
    "412506007": {
        "nombre": "PANTALÓN FELIPE ANGOSTO",
        "precio": 92000
    },
    "412506008": {
        "nombre": "PANTALÓN GARCIA MUY ANGOSTO",
        "precio": 94500
    },
<<<<<<< HEAD
    "411124024": {
        "nombre": "CAMPERA CONCARAN POPLIN",
        "precio": 6290
=======
    "412122203": {
        "nombre": "BERMUDA MORON",
        "precio": 94500
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "411611101": {
        "nombre": "CAMPERA CONCARAN H.",
        "precio": 120000
    },
    "412122001": {
        "nombre": "PANTALÓN TIPO MONTANA MALARGUE",
        "precio": 4520
    },
    "412122002": {
        "nombre": "BERMUDA TIMBO  RECTA",
        "precio": 52100
    },
    "411124024": {
        "nombre": "CAMPERA CONCARAN POPLIN",
        "precio": 6290
    },
    "412104010": {
        "nombre": "PANTALÓN ALVARO 5 BOL DENIM",
        "precio": 3890
    },
    "412104013": {
        "nombre": "PANTALÓN CAMPO RECTO",
        "precio": 61000
    },
<<<<<<< HEAD
    "412102000": {
        "nombre": "PANTALÓN TOMBO CORDEROY",
        "precio": 4350
    },
    "412112105": {
        "nombre": "PANTALÓN ARECO H.",
        "precio": 28680
    },
    "612282101": {
        "nombre": "BOMBACHA ALUMINE M.GABARDINA",
        "precio": 0
    },
    "612283101": {
        "nombre": "BOMBACHA CORONDA RECTA",
        "precio": 81500
    },
    "612124000": {
        "nombre": "BOMBACHA ALUMINE ANGOSTA",
        "precio": 96500
    },
    "612124002": {
        "nombre": "BOMBACHA MARTINA ANGOSTA",
        "precio": 115000
    },
    "612124003": {
        "nombre": "BOMBACHA MORA ANGOSTA",
        "precio": 68000
    },
    "811166066": {
        "nombre": "CHALECO CARRANZA",
        "precio": 60500
    },
    "811166067": {
        "nombre": "RUANA LA CASETA",
        "precio": 113000
    },
    "811135005": {
        "nombre": "RUANA LA CASETA",
        "precio": 84900
    },
    "811135007": {
        "nombre": "SACO LARGO BRIÑAS CON LAZO",
        "precio": 7050
    },
    "811135008": {
        "nombre": "SWEATER ABALOS BOSA",
        "precio": 55000
    },
    "811135009": {
        "nombre": "POLERON AGONCILLO",
        "precio": 50000
    },
    "811135010": {
        "nombre": "POLERON BLANCA",
        "precio": 14160
    },
    "811135011": {
        "nombre": "PONCHO LUJAN",
        "precio": 25900
    },
    "811135012": {
        "nombre": "SWEATER CREMA MANGA ANCHA",
        "precio": 14160
    },
    "811135014": {
        "nombre": "POLERON CALDAS",
        "precio": 23640
    },
    "811135015": {
        "nombre": "MEDIO CIERE CAMPANA",
        "precio": 55800
    },
    "811135016": {
        "nombre": "MEDIO CIERRE CAMPANA",
        "precio": 25430
    },
    "811135018": {
        "nombre": "SACO TILCARA",
        "precio": 86200
    },
    "811135019": {
        "nombre": "SWEATER MAIMARA",
        "precio": 82500
    },
    "811135020": {
        "nombre": "POLERÓN PURMAMARCA",
        "precio": 90900
    },
    "811514106": {
        "nombre": "SWEATER ARROYO OCHOS",
        "precio": 6960
    },
    "811514107": {
        "nombre": "RUANA BELTRAN OCHOS",
        "precio": 103500
    },
    "811514117": {
        "nombre": "CHALECO CARRANZA",
        "precio": 48400
    },
    "811520128": {
        "nombre": "SWEATER COCHINOCA Bosa Combinado",
        "precio": 57300
    },
    "811520129": {
        "nombre": "SWEATER UQUÍA Bosa",
        "precio": 61500
    },
    "811168001": {
        "nombre": "SWEATER COLOME FLAMA",
        "precio": 3070
    },
    "811520015": {
        "nombre": "SWEATER FUNES M-C",
        "precio": 3180
    },
    "811520016": {
        "nombre": "SWEATER LA ISLITA EV",
        "precio": 4220
    },
    "811520017": {
        "nombre": "SWEATER LA BARRA",
        "precio": 68000
    },
    "811520018": {
        "nombre": "SACO LARGO PURMAMARCA CON BOLSILLOS",
        "precio": 47000
    },
    "811520019": {
        "nombre": "SAQUITO CARNAVAL CON VOLADITO",
        "precio": 3660
    },
    "811540002": {
        "nombre": "CARDIGAN HUMAHUACA M. ALG./LANA",
        "precio": 71000
    },
    "811540004": {
        "nombre": "PONCHO PURMAMARCA M. ALG./LANA",
        "precio": 1495
    },
    "911540000": {
        "nombre": "SAQUITO LIMONERO",
        "precio": 1770
    },
    "813106018": {
        "nombre": "CHALECO LA POMA  VERANO MUJER",
        "precio": 2990
    },
    "813106023": {
        "nombre": "CHALECO CACHI MORLEY",
        "precio": 107700
    },
    "824134103": {
        "nombre": "SANDALIA LA VIÑA",
        "precio": 2620
    },
    "824134104": {
        "nombre": "SANDALIA CONCEPCION",
        "precio": 3230
    },
    "824134000": {
        "nombre": "BOTINETA PEHUENIA M.CUERO",
        "precio": 7640
    },
    "824134003": {
        "nombre": "BOTINETA HUARRUCA M. CUERO",
        "precio": 7270
    },
    "824134004": {
        "nombre": "BORCEGO YAMINUE M. CUERO",
        "precio": 6340
    },
    "824134006": {
        "nombre": "BOTINETA OLIVARES",
        "precio": 6560
    },
    "824134007": {
        "nombre": "OJOTA BALSA ( BIRKEN ALTA)",
        "precio": 1500
    },
    "824134008": {
        "nombre": "ZUECO TRADICION ( BIRKEN ALTA)",
        "precio": 1490
    },
    "824134009": {
        "nombre": "SANDALIA CONFORT SAVIA",
        "precio": 4500
    },
    "824134010": {
        "nombre": "SANDALIA TERRENO ( BIRKEN BAJA CRUZADA)",
        "precio": 2760
    },
    "824134011": {
        "nombre": "SANDALIA PAIS ( BIRKEN BAJA)",
        "precio": 1900
    },
    "824134012": {
        "nombre": "SANDALIA FRANCISCANA",
        "precio": 21290
    },
    "813128003": {
        "nombre": "CHALECO MONTE (MUJER)",
        "precio": 2498
    },
    "813107000": {
        "nombre": "CAMPERA LOMAS M",
        "precio": 1800
    },
    "813106011": {
        "nombre": "CAMPERA TECA MODELO POLO MUJER",
        "precio": 15600
    },
    "821134101": {
        "nombre": "SANDALIA MENDOZA",
        "precio": 1200
    },
    "821134103": {
        "nombre": "MOCASIN CALAFATE",
        "precio": 28980
    },
    "821134109": {
        "nombre": "BOTINETA CASABINDO",
        "precio": 9900
    },
    "913122201": {
        "nombre": "CANGURO MANU NIÑO HILO",
        "precio": 5900
    },
    "812124008": {
        "nombre": "BOMBACHA MORA FANTASIA",
        "precio": 106000
    },
    "612102000": {
        "nombre": "BOMBACHA    ALUMINE       MUJER",
        "precio": 72700
    },
    "599541000": {
        "nombre": "PANTALÓN CAPITAL INDUSTRIA",
        "precio": 66500
=======
    "411611101": {
        "nombre": "CAMPERA CONCARAN H.",
        "precio": 120000
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "411101002": {
        "nombre": "CAMPERA CONCARAN H.GABARDINA",
        "precio": 6990
    },
    "212122000": {
        "nombre": "BOMBACHA  OLIVERA     HOMB   CORDEROY",
        "precio": 3840
    },
    "212101005": {
        "nombre": "BOMBACHA OLIVERA FANTASIA",
        "precio": 9120
    },
    "212102000": {
        "nombre": "BOMBACHA OLIVERA CORDEROY",
        "precio": 4990
    },
    "212122211": {
        "nombre": "BOMBACHA ZENÓN FANTASIA",
        "precio": 96000
    },
    "212124000": {
        "nombre": "BOMBACHA OLIVERA",
        "precio": 101000
    },
    "212124002": {
        "nombre": "BOMBACHA ZENON ANGOSTA",
        "precio": 34300
    },
    "212192101": {
        "nombre": "PANTALÓN BAHIA RECTO",
        "precio": 61000
    },
    "212281104": {
        "nombre": "BOMBACHA OLIVERA DENIM",
        "precio": 3840
    },
    "212285101": {
        "nombre": "BOMBACHA OLIVERA H.GABARDINA",
        "precio": 3840
    },
    "212287101": {
        "nombre": "BOMBACHA ZELAYA",
        "precio": 83000
    },
    "012104101": {
        "nombre": "BOMBACHA PAÑALERA BEBE DENIM",
        "precio": 2290
    },
    "012122018": {
        "nombre": "BOMBACHA PAÑALERA DENIM",
        "precio": 50500
    },
    "012280101": {
        "nombre": "BOMBACHA PAÑALERA BB GABARDINA",
        "precio": 3990
    },
    "012281101": {
        "nombre": "BOMBACHA PAÑALERA",
        "precio": 48500
    },
<<<<<<< HEAD
    "324106000": {
        "nombre": "BOTA TERRA TREKKING",
        "precio": 216500
    },
=======
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "112541000": {
        "nombre": "PANTALÓN AMERICA INDUSTRIA",
        "precio": 66500
    },
<<<<<<< HEAD
    "123134023": {
        "nombre": "BOTIN CUYEN",
        "precio": 85000
    },
    "123134026": {
        "nombre": "ZAPATO CUYEN PA",
        "precio": 83500
    },
    "121134004": {
        "nombre": "BOTIN HUEPIL",
        "precio": 81000
    },
    "324106001": {
        "nombre": "BOTA HUELLA TREKKING",
        "precio": 216500
    },
    "724106000": {
        "nombre": "BOTA HUELLA TREKKING",
        "precio": 216500
    },
    "U00173500": {
        "nombre": "CORDONES CLASICOS 120cm",
        "precio": 3500
    },
    "U00173501": {
        "nombre": "CORDON REFORZADOS FANTASÍA 120cm",
        "precio": 4500
    },
    "U00173502": {
        "nombre": "CORDONES REFORZADOS REFLEX 120cm",
        "precio": 6000
    },
    "U21131000": {
        "nombre": "BOTIN NAHUEN",
        "precio": 110000
    },
    "U21131001": {
        "nombre": "BORCEGUÍ NAHUEN",
        "precio": 109000
    },
    "U21131002": {
        "nombre": "BORCEGUÍ NAHUEN T",
        "precio": 113000
    },
    "U23136000": {
        "nombre": "BOTIN GUNEY",
        "precio": 73500
    },
    "123131002": {
        "nombre": "BOTA PETROLERA C/P",
        "precio": 170000
    },
    "121131111": {
        "nombre": "BOTA PETROLERA",
        "precio": 170000
    },
    "121136010": {
        "nombre": "BOTIN FRANCES C/P",
        "precio": 145000
=======
    "U11122002": {
        "nombre": "CAMPERA CLASICA",
        "precio": 170000
    },
    "812124008": {
        "nombre": "BOMBACHA MORA FANTASIA",
        "precio": 106000
    },
    "912122027": {
        "nombre": "PANTALÓN CEREZO",
        "precio": 64500
    },
    "412122216": {
        "nombre": "BERMUDA ANDES CARGO",
        "precio": 82000
    },
    "812122229": {
        "nombre": "PANTALÓN CUMBRES RECTO BULL",
        "precio": 91000
    },
    "412104014": {
        "nombre": "PANTALÓN ANDES",
        "precio": 115000
    },
    "412529003": {
        "nombre": "PANTALÓN MOLINO",
        "precio": 131000
    },
    "412529004": {
        "nombre": "PANTALÓN DOMINGO",
        "precio": 124000
    },
    "812104001": {
        "nombre": "PANTALÓN CHALTEN",
        "precio": 115000
    },
    "812104002": {
        "nombre": "PANTALÓN CALAFATE",
        "precio": 129000
    },
    "812529019": {
        "nombre": "PANTALÓN ACONCAGUA",
        "precio": 122000
    },
    "812542001": {
        "nombre": "PANTALÓN PAMPA",
        "precio": 115000
    },
    "412541017": {
        "nombre": "PANTALON CRESPÓN",
        "precio": 81500
    },
    "812541005": {
        "nombre": "PANTALON CRESPITA",
        "precio": 79500
    },
    "412501001": {
        "nombre": "PANTALON NAVARRO",
        "precio": 110500
    },
    "412501002": {
        "nombre": "BERMUDA NAVARRO",
        "precio": 101000
    },
    "812104004": {
        "nombre": "BERMUDA ALAMEDA",
        "precio": 87500
    },
    "812104005": {
        "nombre": "PANTALON VERBENA",
        "precio": 122000
    },
    "812501003": {
        "nombre": "BERMUDA IRIS",
        "precio": 92000
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "121131001": {
        "nombre": "BOTIN YAVU",
        "precio": 100500
    },
    "924140000": {
        "nombre": "ZAPATILLA FABI FANT.M.JERSEY",
        "precio": 5200
    },
    "924140002": {
        "nombre": "ZAPATILLA FERCHU FANTASIA M.JERSEY",
        "precio": 19700
    },
    "924140003": {
        "nombre": "ZAPATILLA FABI FANT. H. JERSEY",
        "precio": 28000
    },
    "924140005": {
        "nombre": "FLOR- ZAPATILLA CON ABROJO NIÑO",
        "precio": 595
    },
    "924140006": {
        "nombre": "FERCHU- ZAPATILLA ACORDONADA ESTAMPADO HOJAS",
        "precio": 1320
    },
    "924140007": {
        "nombre": "FERCHU- ZAPATILLA ACORDONADA ESTAMPADO PRINT",
        "precio": 2100
    },
    "924140008": {
        "nombre": "ZAPATILLA ANDI",
        "precio": 25900
    },
    "924140009": {
        "nombre": "ALPARGATA FABI ESTAMPADA",
        "precio": 23500
    },
    "924164003": {
        "nombre": "ELI-  NAUTICO ESTAMPADO BATIK",
        "precio": 1170
    },
    "924164009": {
        "nombre": "ZAPATILLA NICO FANTASIA NEGRO",
        "precio": 6900
    },
    "924164011": {
        "nombre": "BOTA ALFON FANTASIA CAMUFLADA",
        "precio": 2580
    },
    "924171000": {
        "nombre": "ZAPATO MARCE COLEGIAL ACORD.",
        "precio": 2690
    },
    "924171001": {
        "nombre": "ZAPATO CRIS COLEGIAL C/ABROJO",
        "precio": 2690
    },
    "924171002": {
        "nombre": "GUILLERMINA CLAU COLEGIAL",
        "precio": 2690
    },
    "924313116": {
        "nombre": "BOTA JOSE BASICA (NIÑOS)",
        "precio": 2260
    },
    "924314101": {
        "nombre": "BOTA JOSE BASICA FANTASIA",
        "precio": 2260
    },
    "924331121": {
        "nombre": "BOTA DE LLUVIA JULI BASICA",
        "precio": 5990
    },
    "924331122": {
        "nombre": "BOTA DE LLUVIA  JULI BASE NUEVA",
        "precio": 29000
    },
    "924500000": {
        "nombre": "ADRI - NAUTICOS JEAN",
        "precio": 850
    },
    "924511000": {
        "nombre": "ZAPATILLA PATO C/ABROJO FANT. M.",
        "precio": 2360
    },
    "924519000": {
        "nombre": "OJOTA ARCO IRIS",
        "precio": 4470
    },
    "924610116": {
        "nombre": "ZAPATILLA FRAN BASICA",
        "precio": 33000
    },
    "924610117": {
        "nombre": "ZAPATILLA ANDI BASICA",
        "precio": 1970
    },
    "924610118": {
        "nombre": "ZAPATILLA FERCHU FANTASIA M.",
        "precio": 2100
    },
    "924610119": {
        "nombre": "ZAPATILLA COLEGIAL ALE",
        "precio": 35000
    },
    "924620116": {
        "nombre": "ZAPATILLA AGUS C/ABROJO",
        "precio": 34500
    },
    "924620119": {
        "nombre": "ZAPATILLA FER COLEGIAL C/ABROJO",
        "precio": 36500
    },
    "924153000": {
        "nombre": "BOTITA NINO MODA TIZI",
        "precio": 3650
    },
    "924164000": {
        "nombre": "GUILLERMINA TATI FANT. S/PUNTERA INTERLO",
        "precio": 1680
    },
    "924164001": {
        "nombre": "BOTITA NINO MODA TIZI",
        "precio": 4290
    },
    "924620140": {
        "nombre": "ZAPATILLA PATO C/ABROJO FANTASIA M.",
        "precio": 2600
    },
<<<<<<< HEAD
    "824121000": {
        "nombre": "BOTA DE LLUVIA MUJER REGINA",
        "precio": 27200
    },
=======
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "823116000": {
        "nombre": "ALPARGATA RECOLETA",
        "precio": 27800
    },
    "823116001": {
        "nombre": "ZAPATILLA FLORES",
        "precio": 26000
    },
<<<<<<< HEAD
    "824106000": {
        "nombre": "ZAPATILLA FLORESTA",
        "precio": 5510
    },
=======
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "824116000": {
        "nombre": "ZAPATILLA ROSADA ADULTO MUJER",
        "precio": 31000
    },
<<<<<<< HEAD
    "824116001": {
        "nombre": "ZAPATILLA ROSADA BAJA",
        "precio": 29500
    },
=======
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "824116003": {
        "nombre": "ZUECO PRADERAS",
        "precio": 5990
    },
<<<<<<< HEAD
    "824523000": {
        "nombre": "OJOTA SANTA RITA",
        "precio": 2510
    },
    "824523001": {
        "nombre": "OJOTA SANTA RITA STP",
        "precio": 7000
    },
    "824523002": {
        "nombre": "OJOTA SAN TELMO",
        "precio": 2760
    },
    "922140000": {
        "nombre": "ZAPATILLA FERCHU ESTAMPADA",
=======
    "824106000": {
        "nombre": "ZAPATILLA FLORESTA",
        "precio": 5510
    },
    "024101000": {
        "nombre": "ZAPATILLA MARTI FANT.BB H.GAB.",
        "precio": 1160
    },
    "024101001": {
        "nombre": "ZAPATILLA JUANI BB",
        "precio": 23700
    },
    "024102001": {
        "nombre": "BOTA JUANI BASICA BB FANTASIA H.",
        "precio": 1930
    },
    "024105000": {
        "nombre": "ZAPATILLA OLI BASICA BB CANVAS",
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
        "precio": 1320
    },
    "922140001": {
        "nombre": "FERCHU-ZAPATILLA FANTASIA NIÑO CORDON",
        "precio": 30000
    },
    "922140002": {
        "nombre": "FERCHU-ZAPATILLA FANTASIA NIÑO CORDON",
        "precio": 1320
    },
    "923134000": {
        "nombre": "ZAPATILLA MATI CON CORDON",
        "precio": 26600
    },
    "923134001": {
        "nombre": "ZAPATILLA MATI CON ABROJO",
        "precio": 38500
    },
    "923173000": {
        "nombre": "OJOTA RENO",
        "precio": 16000
    },
    "923519001": {
        "nombre": "SANDALIA VALEN UNISEX",
        "precio": 29000
    },
    "924101000": {
        "nombre": "ZAPATILLA FABI FANT.H.GAB.",
        "precio": 1320
    },
    "924105000": {
        "nombre": "ZAPATILLA FABI BASICA CANVAS",
        "precio": 1320
    },
    "924105003": {
        "nombre": "LAU- ZAPATILLA ACORDONADA PANAMA",
        "precio": 27700
    },
    "924105005": {
        "nombre": "LAU-  ZAPATILLA ACORDONADA LUNARES",
        "precio": 1280
    },
    "924105008": {
        "nombre": "ELI-  NAUTICO ESTAMPADO PRINT",
        "precio": 1170
    },
    "924105009": {
        "nombre": "ZAPATILLA FERCHU FANTASIA NIÑO CORDON",
        "precio": 1970
    },
    "924105010": {
        "nombre": "NAUTICO MARIAN CORDON NIÑO FANTASIA",
        "precio": 1760
    },
    "924105011": {
        "nombre": "BOTA JOSE CORDON NIÑO FANTASIA",
        "precio": 2260
    },
    "924105013": {
        "nombre": "ZAPATILLA NICO ABROJO NIÑO BUMPER FANTASIA",
        "precio": 5940
    },
    "924105014": {
        "nombre": "ZAPATILLA AGUS GLITTER",
        "precio": 2200
    },
    "924105019": {
        "nombre": "ZAPATIILLA IVI CAMUFLADO AZUL",
        "precio": 29900
    },
    "924106000": {
        "nombre": "ZAPATILLA TORI",
        "precio": 12210
    },
    "924106001": {
        "nombre": "ZAPATILLA ANITA",
        "precio": 37900
    },
    "924106002": {
        "nombre": "ZAPATILLA RAFA",
        "precio": 38700
    },
    "924106003": {
        "nombre": "ZAPATILLA RIO",
        "precio": 33000
    },
    "924106004": {
        "nombre": "SANDALIA CRUZ",
        "precio": 47000
    },
    "924106005": {
        "nombre": "SANDALIA ADRI",
        "precio": 45000
    },
    "924106006": {
        "nombre": "SANDALIA LUCA",
        "precio": 25600
    },
    "924106007": {
        "nombre": "SANDALIA DELIA",
        "precio": 35000
    },
    "924106011": {
        "nombre": "ZAPATILLA MIEL",
        "precio": 37900
    },
    "924116000": {
        "nombre": "GUILLERMINA TATI S/PUNTERA CANVAS",
        "precio": 1280
    },
    "924116002": {
        "nombre": "ZAPATILLA PATO C/ABROJO FANTASIA H. CANV",
        "precio": 1350
    },
    "924116007": {
        "nombre": "TATI- GUILLERMINA LISA",
        "precio": 22500
    },
    "924116009": {
        "nombre": "BEL- ZAPATILLA SIN CORDON NIÑA",
        "precio": 1760
    },
    "924116010": {
        "nombre": "FLOR- ZAPATILLA CON ABROJO NIÑA",
        "precio": 595
    },
    "924116050": {
        "nombre": "ZAPATILLA LU",
        "precio": 31800
    },
    "924116051": {
        "nombre": "GUILLERMINA TATI ESTAMPADA",
        "precio": 8890
    },
    "143128104": {
        "nombre": "MEDIA SOQUETE | USO INTENSIVO",
        "precio": 16500
    },
    "143128105": {
        "nombre": "MEDIA CAÑA BAJA | USO INTENSIVO",
        "precio": 16500
    },
    "143128106": {
        "nombre": "MEDIA CAÑA 3/4 | USO INTENSIVO",
        "precio": 18500
    },
    "143128103": {
        "nombre": "MEDIA TÉRMICA CAÑA 3/4",
        "precio": 8000
    },
    "U43165000": {
        "nombre": "MEDIA TUBO INDUSTRIA ALGODON",
        "precio": 4100
    },
    "943122001": {
        "nombre": "MEDIA CAÑA 3/4 COLEGIAL (PX3)",
        "precio": 15000
    },
    "943122002": {
        "nombre": "INFANTIL CAÑA INVISIBLE PAX3",
        "precio": 2500
    },
    "143106000": {
        "nombre": "MEDIA INVISIBLE MELANGE",
        "precio": 4900
    },
    "143122003": {
        "nombre": "MEDIA CAÑA 3/4 CAMUFLADA (PX3)",
        "precio": 21500
    },
    "143122006": {
        "nombre": "MEDIA CAÑA 3/4 COMBINADA (PX3)",
        "precio": 18500
    },
    "143122007": {
        "nombre": "CAÑA INVISIBLE LISA SIMPLE TOALLA. ALGODÓN C LYCRA PAX3",
        "precio": 16000
    },
    "143122002": {
        "nombre": "MEDIA CAÑA 3/4 ALGODÓN TOALLA (PX3)",
        "precio": 18000
    },
    "143122008": {
        "nombre": "CAÑA INVISIBLE RAYADA MUJER PAX3",
        "precio": 900
    },
    "143122009": {
        "nombre": "BALERINA MUJER",
        "precio": 4700
    },
    "143122108": {
        "nombre": "MEDIA TOALLA ALGODON CALA BAJA",
        "precio": 5200
    },
    "143122109": {
        "nombre": "MEDIA MUJER CAÑA BAJA ALGODON Y TOALLA PAX3",
        "precio": 4900
    },
    "143122110": {
        "nombre": "MEDIA CAÑA 3/4 SIN TOALLA - RAYAS puño morley",
        "precio": 5500
    },
    "143122111": {
        "nombre": "MEDIA CAÑA 3/4 SIN TOALLA - LISA puño morley",
        "precio": 5500
    },
    "143128000": {
        "nombre": "MEDIA TÉRMICA BÁSICA",
        "precio": 9500
    },
    "143128001": {
        "nombre": "MEDIA DE MICROFIBRA 3-4",
        "precio": 220
    },
    "143128003": {
        "nombre": "MEDIA CAÑA BAJA MICROFIBRA (PX3)",
        "precio": 5200
    },
    "143128004": {
        "nombre": "MEDIA MICROFIBRA PAMPERO PAX3",
        "precio": 18000
    },
    "143128005": {
        "nombre": "MEDIA CAÑA 3/4 MICROFIBRA (PX3)",
        "precio": 18500
    },
    "143128006": {
        "nombre": "MEDIA CAÑA BAJA CON HILO DE PLATA",
        "precio": 11500
    },
    "143513000": {
        "nombre": "MEDIA SUR",
        "precio": 4900
    },
    "143513001": {
        "nombre": "MEDIA NORTE",
        "precio": 4900
    },
    "143513002": {
        "nombre": "MEDIA CAÑA 3/4 BÁSICA (PX3)",
        "precio": 18500
    },
<<<<<<< HEAD
    "143513003": {
        "nombre": "MEDIA CAÑA INVISIBLE RAYAS (PX3)",
        "precio": 4950
    },
    "143513004": {
        "nombre": "MEDIA CALAFATE",
        "precio": 5700
    },
    "143513005": {
        "nombre": "MEDIA CAÑA INVISIBLE LUNARES (PX3)",
        "precio": 4950
=======
    "424121142": {
        "nombre": "OJOTA MARONI",
        "precio": 3090
    },
    "424523000": {
        "nombre": "OJOTA CABALLITO",
        "precio": 3470
    },
    "424116004": {
        "nombre": "ZAPATILLA COLON ADULTO HOMBRE",
        "precio": 30000
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "143513006": {
        "nombre": "MEDIA PENÍNSULA VALDÉS",
        "precio": 5700
    },
<<<<<<< HEAD
    "151128001": {
        "nombre": "CAMISETA TÉRMICA MANGA LARGA CON HILO DE PLATA",
        "precio": 34500
=======
    "824523000": {
        "nombre": "OJOTA SANTA RITA",
        "precio": 2510
    },
    "824523001": {
        "nombre": "OJOTA SANTA RITA STP",
        "precio": 7000
    },
    "824523002": {
        "nombre": "OJOTA SAN TELMO",
        "precio": 2760
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "152128000": {
        "nombre": "BÓXER CORTO CON HILO DE PLATA",
        "precio": 1770
    },
    "152128001": {
        "nombre": "BÓXER LARGO TÉRMICO CON HILO DE PLATA",
        "precio": 34500
    },
    "152128002": {
        "nombre": "BOXER MICROFIBRA",
        "precio": 15900
    },
    "152128003": {
        "nombre": "CALZA MICROFIBRA",
        "precio": 36600
    },
    "U13106005": {
        "nombre": "CAMPERA VIALTEC IMPERMUABLE ROYAL",
        "precio": 341500
    },
    "134110001": {
        "nombre": "GUANTE HERCULES REFORZADO",
        "precio": 5500
    },
    "134110010": {
        "nombre": "GUANTE CUTEX MAX NITRO ANTICORTE",
        "precio": 49000
    },
    "134110050": {
        "nombre": "GUANTE ORCA INDUSTRIAL DOBLE NITRILO",
        "precio": 12000
    },
    "134110100": {
        "nombre": "GUANTE GLADIATOR ALTO IMPACTO",
        "precio": 45000
    },
    "134110101": {
        "nombre": "GUANTE MINERO COBERTURA TPR ANTICORTE",
        "precio": 50500
    },
    "134171010": {
        "nombre": "GUANTE CUTEX TOUCH ANTICORTE BAÑO PU",
        "precio": 18500
    },
    "143128007": {
        "nombre": "MEDIA CAÑA 3/4 CON HILO DE PLATA",
        "precio": 16000
    },
    "143128010": {
        "nombre": "MEDIA CAÑA INVISIBLE MICROFIBRA (PX3)",
        "precio": 16000
    },
    "143128011": {
        "nombre": "MEDIA CAÑA INVISIBLE CON HILO DE PLATA",
        "precio": 8500
    },
    "143128012": {
        "nombre": "CAÑA INVISIBLE MICROFIBRA MOULINE",
        "precio": 900
    },
    "143128100": {
        "nombre": "MEDIA TÉRMICA TÉCNICA",
        "precio": 11000
    },
    "143128102": {
        "nombre": "MEDIA TECNICA MICROFIBRA CON TOALLA PAX3",
        "precio": 6900
    },
    "111121013": {
        "nombre": "CAPA DE LLUVIA STORM VIAL",
        "precio": 61500
    },
    "143513000": {
        "nombre": "MEDIA SUR",
        "precio": 4900
    },
<<<<<<< HEAD
    "U45106006": {
        "nombre": "BOLSO PORTA HERRAMIENTAS HERCULES INDUSTRIAL",
        "precio": 89500
    },
    "U45106007": {
        "nombre": "BOLSO PORTA HERRAMIENTAS MINERO PAMPERO PISO RIGIDO",
        "precio": 157000
    },
    "U45106008": {
        "nombre": "BOLSO PORTA MAQUINAS HERRAMIENTAS GLADIADOR PAMPERO",
        "precio": 129000
    },
    "U45106009": {
        "nombre": "PORTA HERRAMIENTAS ARQUITECTO - LAPIZ Y CUTTER PAMPERO",
        "precio": 37500
    },
    "U45106010": {
        "nombre": "PORTA HERRAMIENTAS FUNDA PARA BALDE PAMPERO",
        "precio": 32000
    },
    "U45106011": {
        "nombre": "PORTA HERRAMIENTAS CLAVERA DOBLE REFORZADO PAMPERO",
        "precio": 49500
    },
    "U45106012": {
        "nombre": "PORTA HERRAMIENTAS CONSTRUCTOR PAMPERO",
        "precio": 53500
    },
    "U45106013": {
        "nombre": "PORTA HERRAMIENTAS TALADRO - ATORNILLADOR PAMPERO",
        "precio": 63500
    },
    "U45106014": {
        "nombre": "PORTA HERRAMIENTAS DURLOCKERO DOBLE PAMPERO",
        "precio": 105000
    },
    "U45106015": {
        "nombre": "CINTURON TACTICO REFORZADO PARA PORTA HERRAMIENTAS PAMPERO",
        "precio": 20000
    },
    "U45106016": {
        "nombre": "CHALECO PORTA HERRAMIENTAS PAMPERO",
        "precio": 119000
    },
    "U45106017": {
        "nombre": "PORTA HERRAMIENTAS PAMPERO \"CINTA METRICA\"",
        "precio": 28000
    },
    "U45106018": {
        "nombre": "PORTA HERRAMIENTAS PAMPERO \"ELECTRICISTA\"",
        "precio": 39500
    },
    "99004": {
        "nombre": "CINTA COMBINADA 40MM - TRANSFER REFLECTIVO 10MM AMARILLO",
        "precio": 1000
    },
    "99005": {
        "nombre": "CINTA HIGH GLOSS 1´´",
        "precio": 1000
    },
    "99006": {
        "nombre": "CINTA HIGH GLOSS 2´´",
        "precio": 1500
    },
    "99007": {
        "nombre": "99007 CINTA REFLECTIVA PLATA 1 PULGADA",
        "precio": 250
    },
    "99008": {
        "nombre": "CINTA REFLECTIVA PLATA 2 PULGADAS (50MM) P/COSER",
        "precio": 500
    },
    "99009": {
        "nombre": "CINTA IGNIFUGA REFLECTIVA PLATA - 1 PULGADA (25MM)",
        "precio": 3500
    },
    "99010": {
        "nombre": "CINTA IGNIFUGA REFLECTIVA PLATA - 2 PULGADA (50MM)",
        "precio": 6500
    },
    "99011": {
        "nombre": "CINTA REFLECTIVA TRANSFER PLATA 1 PULGADA (25MM) P/PLANCHA",
        "precio": 1000
    },
    "99012": {
        "nombre": "CINTA REFLECTIVA TRANSFER PLATA 2 PULGADA (50MM) P/PLANCHA",
        "precio": 1500
    },
    "FR00002Z10": {
        "nombre": "VIDRIO VERDE DIN 10 105 X 50 MM COD 1050111",
        "precio": 5000
    },
    "FR10001A01": {
        "nombre": "VIDRIO OPTICO INCOLORO P/SOLD. ELECTRICA 105X50X2MM",
        "precio": 1000
    },
    "KN95": {
        "nombre": "BARBIJO KN95",
        "precio": 70
    },
    "136533004": {
        "nombre": "CINTURÓN LINDERO",
        "precio": 83500
=======
    "143513001": {
        "nombre": "MEDIA NORTE",
        "precio": 4900
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "143513002": {
        "nombre": "MEDIA CAÑA 3/4 BÁSICA (PX3)",
        "precio": 18500
    },
    "143513003": {
        "nombre": "MEDIA CAÑA INVISIBLE RAYAS (PX3)",
        "precio": 4950
    },
    "143513004": {
        "nombre": "MEDIA CALAFATE",
        "precio": 5700
    },
    "143513005": {
        "nombre": "MEDIA CAÑA INVISIBLE LUNARES (PX3)",
        "precio": 4950
    },
    "143513006": {
        "nombre": "MEDIA PENÍNSULA VALDÉS",
        "precio": 5700
    },
    "151128001": {
        "nombre": "CAMISETA TÉRMICA MANGA LARGA CON HILO DE PLATA",
        "precio": 34500
    },
    "152128000": {
        "nombre": "BÓXER CORTO CON HILO DE PLATA",
        "precio": 1770
    },
    "152128001": {
        "nombre": "BÓXER LARGO TÉRMICO CON HILO DE PLATA",
        "precio": 34500
    },
    "152128002": {
        "nombre": "BOXER MICROFIBRA",
        "precio": 15900
    },
    "152128003": {
        "nombre": "CALZA MICROFIBRA",
        "precio": 36600
    },
    "943122001": {
        "nombre": "MEDIA CAÑA 3/4 COLEGIAL (PX3)",
        "precio": 15000
    },
    "943122002": {
        "nombre": "INFANTIL CAÑA INVISIBLE PAX3",
        "precio": 2500
    },
    "143128104": {
        "nombre": "MEDIA SOQUETE | USO INTENSIVO",
        "precio": 16500
    },
    "143128105": {
        "nombre": "MEDIA CAÑA BAJA | USO INTENSIVO",
        "precio": 16500
    },
    "143128106": {
        "nombre": "MEDIA CAÑA 3/4 | USO INTENSIVO",
        "precio": 18500
    },
    "143128103": {
        "nombre": "MEDIA TÉRMICA CAÑA 3/4",
        "precio": 8000
    },
<<<<<<< HEAD
    "136156004": {
        "nombre": "MAMELUCO DESCART.IND.LAMINADO PAMPERO",
        "precio": 10500
    },
    "136156005": {
        "nombre": "MAMELUCO HOBBISTA RESPIRABLE PAMPERO",
        "precio": 6000
    },
    "136517008": {
        "nombre": "PROTECTOR LUMBAR PAMPERO",
        "precio": 22500
    },
    "136121009": {
        "nombre": "PONCHO PECHERA REFLECTIVO MICROPERFORADO AMARILLO CLASE 1",
        "precio": 4500
    },
    "136121010": {
        "nombre": "CHALECO REFLECTIVO MUNICIPAL C/CIERRE",
        "precio": 13500
    },
    "136121011": {
        "nombre": "CHALECO `VIALTEC´TRUCKER 4 BOLSILLOS AMARILLO - (L-XXL)",
        "precio": 20500
    },
    "136121012": {
        "nombre": "CHELECO REFLECTIVO PAMPERO CLASE 1",
        "precio": 4000
    },
    "1000113": {
        "nombre": "MAMELUCO IGNIFUGO JUPITER (PETROLERO) 7OZ - (S-XL)",
        "precio": 251000
    },
    "1000211": {
        "nombre": "MAMELUCO IGNIFUGO CONTRATISTA NOMEX - 4,5 (PETROLERO) - (S-XL)",
        "precio": 295500
    },
    "1000325": {
        "nombre": "MAMELUCO IGNIFUGO LIVIANO C/REFLECTIVO - 4.5OZ NOMES (2XL-4XL)",
        "precio": 316500
    },
    "1000326": {
        "nombre": "MAMELUCO IGNIFUGO INDUSTRIAL C/REFLECTIVO - 6OZ - NOMEX (2XL-4XL)",
        "precio": 389000
    },
    "1000330": {
        "nombre": "MAMELUCO ARCO ELECTRICO CLASE 1 - 6.5OZ DURAPRO AZUL - (L-XL)",
        "precio": 346000
    },
    "1000415": {
        "nombre": "MAMELUCO ECO FIRE IGNIFUGADO 8OZ NAVY (S-XL)",
        "precio": 273000
    },
    "100223": {
        "nombre": "CAMPERA IGNIFUGA JUPITER - (S-XL)",
        "precio": 323000
    },
    "100263": {
        "nombre": "CAMPERA IGNIFUGA SOFTSHELL INDUSTRIAL - NOMEX (XS-3XL)",
        "precio": 513500
    },
    "100264": {
        "nombre": "CAMPERA LIVIANA TERMICA IGNIFUGA - 4.5oz - NOMEX (2XL-4XL)",
        "precio": 277000
    },
    "100312": {
        "nombre": "CAMISA IGNIFUGA - 6OZ - NOMEX AZUL (34-52)",
        "precio": 202000
    },
    "100313": {
        "nombre": "CAMISA IGNIFUGA - 4.5 OZ NOMEX (36-42)",
        "precio": 171500
    },
    "100350": {
        "nombre": "CAMISA FLASH ARCO ELECTRICO CLASE 1 - 6.5OZ- DURAPRO AZUL (36-42)",
        "precio": 179500
    },
    "100360": {
        "nombre": "CAMISA `NORAI`ANTIACIDA - (36-48)",
        "precio": 58500
    },
    "100361": {
        "nombre": "GUARDAPOLVO `NORAI`ANTIACIDO - (S-XL)",
        "precio": 99000
    },
    "100422": {
        "nombre": "PANTALÓN IGNIFUGO - 6OZ - NOMEX AZUL- (36-42)",
        "precio": 225500
    },
    "100423": {
        "nombre": "PANTALÓN IGNIFUGO - 4.5OZ - NOMEX (34-44)",
        "precio": 175500
    },
    "100450": {
        "nombre": "PANTALÓN FLASH ARCO ELECTRICO CLASE 1- 6.5OZ- DURAPRO AZUL (36-42)",
        "precio": 203500
    },
    "100460": {
        "nombre": "PANTALÓN NORAI ANTIACIDO (36-60)",
        "precio": 60000
    },
    "100556": {
        "nombre": "BUZO FRIZADO PESADO IGNIFUGO - )36-48)",
        "precio": 133000
    },
    "100566": {
        "nombre": "REMERA TERMICA MANGA LARGA INTERIOR IGNIFUGA - (36-48)",
        "precio": 60500
    },
    "100576": {
        "nombre": "CHOMBA JERSEY MANGA LARGA IGNIFUGA - (36-48)",
        "precio": 88500
    },
    "100686": {
        "nombre": "CALZONCILLO LARGO IGNIFUGO - (36-48)",
        "precio": 60500
    },
    "11600000": {
        "nombre": "PANTALÓN DE TRABAJO DE POLIESTER (SIMIL ANTIACIDO) AZUL MARINO",
        "precio": 31500
    },
    "11610000": {
        "nombre": "CAMISA DE TRABAJO DE POLIESTER (SIMIL ANTIACIDIO)",
        "precio": 31500
    },
    "11870000": {
        "nombre": "DELANTAL JEAN 14OZ",
        "precio": 12500
    },
    "531617": {
        "nombre": "PANTALÓN PRIMERA PIEL ECONOMICO ´CALIMA´POLIESTER BLANCO",
        "precio": 17500
    },
    "531631": {
        "nombre": "CAMISETA PRIMERA PIEL ECONOMICO ´CALIMIA´POLIESTER - BLANCO",
        "precio": 17000
=======
    "U43165000": {
        "nombre": "MEDIA TUBO INDUSTRIA ALGODON",
        "precio": 4100
    },
    "98501": {
        "nombre": "PROTECTOR AUDITIVO TIPO COPA H6 V/H510A VINCHA PELTOR - 3M",
        "precio": 138500
    },
    "98502": {
        "nombre": "PROTECTOR AUDITIVO P/CASCO H6 PELTOR H510 - 3 M",
        "precio": 138500
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "98503": {
        "nombre": "PROTECTOR AUDITIVO TIPO COPA MODELO EX H9/ H520P3E P/CASCO",
        "precio": 193500
    },
    "98504": {
        "nombre": "PROTECTOR AUDITIVO TIPO COPA (VINCHA) MODELO H9V/ H520A",
        "precio": 193500
    },
    "98505": {
        "nombre": "PROTECTOR AUDITIVO TIPO COPA (VINCHA) EX H10/ H540A PELTOR - 3M",
        "precio": 318500
    },
    "98506": {
        "nombre": "PROTECTOR AUDITIVO P/CASCO EX H10 / H540P PELTOR - 3M",
        "precio": 318500
    },
    "98508": {
        "nombre": "TAPONES AUDITIVOS ENDOAURAL FEAM C/CORDEL 1110 * 3M",
        "precio": 2000
    },
    "99003": {
        "nombre": "99003 CINTA COMBINADA",
        "precio": 500
    },
    "99004": {
        "nombre": "CINTA COMBINADA 40MM - TRANSFER REFLECTIVO 10MM AMARILLO",
        "precio": 1000
    },
<<<<<<< HEAD
    "92114": {
        "nombre": "GUANTE ULTRANO 553 STREECH VENTILADO - MAPA (7-10)",
        "precio": 11500
    },
    "92120": {
        "nombre": "Guante Krytech 586- gte tejido anticorte",
        "precio": 25000
    },
    "92121": {
        "nombre": "GUANTE ANTICORTE NITRILO - KRYNIT 528 - MAPA - (8-11)",
        "precio": 64500
    },
    "92125": {
        "nombre": "GUANTE ANTICORTE LATEX - KROFLEX 840 - MAPA - 10",
        "precio": 44000
=======
    "99005": {
        "nombre": "CINTA HIGH GLOSS 1´´",
        "precio": 1000
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "99006": {
        "nombre": "CINTA HIGH GLOSS 2´´",
        "precio": 1500
    },
    "99007": {
        "nombre": "99007 CINTA REFLECTIVA PLATA 1 PULGADA",
        "precio": 250
    },
    "99008": {
        "nombre": "CINTA REFLECTIVA PLATA 2 PULGADAS (50MM) P/COSER",
        "precio": 500
    },
    "99009": {
        "nombre": "CINTA IGNIFUGA REFLECTIVA PLATA - 1 PULGADA (25MM)",
        "precio": 3500
    },
    "99010": {
        "nombre": "CINTA IGNIFUGA REFLECTIVA PLATA - 2 PULGADA (50MM)",
        "precio": 6500
    },
    "99011": {
        "nombre": "CINTA REFLECTIVA TRANSFER PLATA 1 PULGADA (25MM) P/PLANCHA",
        "precio": 1000
    },
    "99012": {
        "nombre": "CINTA REFLECTIVA TRANSFER PLATA 2 PULGADA (50MM) P/PLANCHA",
        "precio": 1500
    },
    "FR00002Z10": {
        "nombre": "VIDRIO VERDE DIN 10 105 X 50 MM COD 1050111",
        "precio": 5000
    },
    "FR10001A01": {
        "nombre": "VIDRIO OPTICO INCOLORO P/SOLD. ELECTRICA 105X50X2MM",
        "precio": 1000
    },
    "KN95": {
        "nombre": "BARBIJO KN95",
        "precio": 70
    },
    "95401": {
        "nombre": "RESPIRADOR MOD: 8210 S/VALVULA P/PARTICULAS N95 - 3M",
        "precio": 8500
    },
    "95403": {
        "nombre": "SEMI-MASCARA MOD: 6200 - 3M-",
        "precio": 131500
    },
    "95404": {
        "nombre": "FILTRO MOD: 2091 PARA PARTICULAS P100 - 3M-",
        "precio": 43000
    },
    "95406": {
        "nombre": "FILTRO MOD: 6002 GAS ACIDO CARBON ACTIVADO - 3M-",
        "precio": 76500
    },
    "95407": {
        "nombre": "FILTRO MOD: 6003 P/VAPOR ORGANICO Y GASES ACIDOS CARBON ACT. - 3M",
        "precio": 74500
    },
    "95408": {
        "nombre": "CARTUCHO MOD: 6004 P/AMONIACO Y METILAMINA - 3 M",
        "precio": 83500
    },
    "95409": {
        "nombre": "CARTUCHO MOD: 6005 P/FORMALDEHIDO - 3M",
        "precio": 86500
    },
    "95410": {
        "nombre": "CARTUCHO MOD: 6006 MULTIGAS/VAPORES - 3M",
        "precio": 92500
    },
    "95411": {
        "nombre": "CARTUCHO MULTIGAS/VAPOR ORGANICO Y PARTICULAS P100/60926 - 3M",
        "precio": 161500
    },
    "95412": {
        "nombre": "PREFILTRO MOD:2071 P/PARTICULAS P95 - 3M",
        "precio": 35000
    },
    "95413": {
        "nombre": "RESPIRADOR MOD: 8214 P/SOLDADURA NIVELES MOLESTOS DE VAPORES",
        "precio": 75500
    },
    "95414": {
        "nombre": "FILTRO MOD: 6001 P/VAPORES ORGANICOS CARBON ACTIVADO - 3M",
        "precio": 69500
    },
    "95415": {
        "nombre": "PREFILTRO MOD: 5N11 P/PARTICUALAS N95 - 3M",
        "precio": 18000
    },
    "95416": {
        "nombre": "SEMI-MASCARA MOD:7502 SILICONA - 3M",
        "precio": 285000
    },
    "95418": {
        "nombre": "SEMI-MASCARA MOD:7501 - 3M",
        "precio": 285000
    },
    "95419": {
        "nombre": "RESPIRADOR MOD:8577 DESCARTABLE P95 NIV/MOLESTOS DE VAPORES",
        "precio": 45000
    },
<<<<<<< HEAD
    "92182": {
        "nombre": "GUANTE EXTREMO ESTANCO BLANCO - TEMP COOK 476 - MAPA - 11",
        "precio": 408000
    },
    "92190": {
        "nombre": "FARO BUSCAHUELLA P/12V -",
        "precio": 88000
    },
    "98501": {
        "nombre": "PROTECTOR AUDITIVO TIPO COPA H6 V/H510A VINCHA PELTOR - 3M",
        "precio": 138500
    },
    "98502": {
        "nombre": "PROTECTOR AUDITIVO P/CASCO H6 PELTOR H510 - 3 M",
        "precio": 138500
    },
    "98503": {
        "nombre": "PROTECTOR AUDITIVO TIPO COPA MODELO EX H9/ H520P3E P/CASCO",
        "precio": 193500
    },
    "98504": {
        "nombre": "PROTECTOR AUDITIVO TIPO COPA (VINCHA) MODELO H9V/ H520A",
        "precio": 193500
    },
    "98505": {
        "nombre": "PROTECTOR AUDITIVO TIPO COPA (VINCHA) EX H10/ H540A PELTOR - 3M",
        "precio": 318500
=======
    "95423": {
        "nombre": "RETENEDOR MOD: 501 DE FILTRO DE PARTICULAS - 3M",
        "precio": 24000
    },
    "95425": {
        "nombre": "FILTRO MOD: 7093 P/PARTICULAS P100 PROTEGIDO - 3M",
        "precio": 89000
    },
    "95426": {
        "nombre": "MASCARA MOD: 6900 PANORAMICA - 3M",
        "precio": 1264000
    },
    "95429": {
        "nombre": "RESPIRADOR MOD: 8511 N95 C/VALVULA - 3M",
        "precio": 21000
    },
    "95531": {
        "nombre": "BANDERA PELIGRO REFORZADA CON LEYENDA 50X70",
        "precio": 8000
    },
    "95532": {
        "nombre": "BANDERA PELIGRO CON LEYENDA 60X90",
        "precio": 12500
    },
    "95553": {
        "nombre": "BANDERA PELIGRO CON LEYENDA 35X60",
        "precio": 5500
    },
    "95556": {
        "nombre": "BANDERA PELIGRO ECONOMICA 50X70 S/LEYENDA",
        "precio": 4500
    },
    "95564": {
        "nombre": "BANDERA PRECAUCION AMARILLA Y NEGRA S/LEYENDA 50X70",
        "precio": 8500
    },
    "96100": {
        "nombre": "TAPETE ANTIFATIGA ERGONOMICO 0,65 X 1,10",
        "precio": 187000
    },
    "95201": {
        "nombre": "ESTACION LAVAOJOS SERVUS MOD 3826",
        "precio": 167000
    },
    "95001": {
        "nombre": "PUNTERA PLASTICA SOBRE CALZADO - PARA VISITA-",
        "precio": 41500
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "98506": {
        "nombre": "PROTECTOR AUDITIVO P/CASCO EX H10 / H540P PELTOR - 3M",
        "precio": 318500
    },
    "98508": {
        "nombre": "TAPONES AUDITIVOS ENDOAURAL FEAM C/CORDEL 1110 * 3M",
        "precio": 2000
    },
    "99003": {
        "nombre": "99003 CINTA COMBINADA",
        "precio": 500
    },
    "95201": {
        "nombre": "ESTACION LAVAOJOS SERVUS MOD 3826",
        "precio": 167000
    },
    "95001": {
        "nombre": "PUNTERA PLASTICA SOBRE CALZADO - PARA VISITA-",
        "precio": 41500
    },
    "95401": {
        "nombre": "RESPIRADOR MOD: 8210 S/VALVULA P/PARTICULAS N95 - 3M",
        "precio": 8500
    },
    "95403": {
        "nombre": "SEMI-MASCARA MOD: 6200 - 3M-",
        "precio": 131500
    },
    "95404": {
        "nombre": "FILTRO MOD: 2091 PARA PARTICULAS P100 - 3M-",
        "precio": 43000
    },
    "95406": {
        "nombre": "FILTRO MOD: 6002 GAS ACIDO CARBON ACTIVADO - 3M-",
        "precio": 76500
    },
    "95407": {
        "nombre": "FILTRO MOD: 6003 P/VAPOR ORGANICO Y GASES ACIDOS CARBON ACT. - 3M",
        "precio": 74500
    },
    "95408": {
        "nombre": "CARTUCHO MOD: 6004 P/AMONIACO Y METILAMINA - 3 M",
        "precio": 83500
    },
    "95409": {
        "nombre": "CARTUCHO MOD: 6005 P/FORMALDEHIDO - 3M",
        "precio": 86500
    },
    "95410": {
        "nombre": "CARTUCHO MOD: 6006 MULTIGAS/VAPORES - 3M",
        "precio": 92500
    },
    "95411": {
        "nombre": "CARTUCHO MULTIGAS/VAPOR ORGANICO Y PARTICULAS P100/60926 - 3M",
        "precio": 161500
    },
    "95412": {
        "nombre": "PREFILTRO MOD:2071 P/PARTICULAS P95 - 3M",
        "precio": 35000
    },
    "95413": {
        "nombre": "RESPIRADOR MOD: 8214 P/SOLDADURA NIVELES MOLESTOS DE VAPORES",
        "precio": 75500
    },
    "95414": {
        "nombre": "FILTRO MOD: 6001 P/VAPORES ORGANICOS CARBON ACTIVADO - 3M",
        "precio": 69500
    },
    "95415": {
        "nombre": "PREFILTRO MOD: 5N11 P/PARTICUALAS N95 - 3M",
        "precio": 18000
    },
    "95416": {
        "nombre": "SEMI-MASCARA MOD:7502 SILICONA - 3M",
        "precio": 285000
    },
    "95418": {
        "nombre": "SEMI-MASCARA MOD:7501 - 3M",
        "precio": 285000
    },
    "95419": {
        "nombre": "RESPIRADOR MOD:8577 DESCARTABLE P95 NIV/MOLESTOS DE VAPORES",
        "precio": 45000
    },
    "95423": {
        "nombre": "RETENEDOR MOD: 501 DE FILTRO DE PARTICULAS - 3M",
        "precio": 24000
    },
    "95425": {
        "nombre": "FILTRO MOD: 7093 P/PARTICULAS P100 PROTEGIDO - 3M",
        "precio": 89000
    },
    "95426": {
        "nombre": "MASCARA MOD: 6900 PANORAMICA - 3M",
        "precio": 1264000
    },
    "95429": {
        "nombre": "RESPIRADOR MOD: 8511 N95 C/VALVULA - 3M",
        "precio": 21000
    },
    "95531": {
        "nombre": "BANDERA PELIGRO REFORZADA CON LEYENDA 50X70",
        "precio": 8000
    },
    "95532": {
        "nombre": "BANDERA PELIGRO CON LEYENDA 60X90",
        "precio": 12500
    },
    "95553": {
        "nombre": "BANDERA PELIGRO CON LEYENDA 35X60",
        "precio": 5500
    },
    "95556": {
        "nombre": "BANDERA PELIGRO ECONOMICA 50X70 S/LEYENDA",
        "precio": 4500
    },
    "95564": {
        "nombre": "BANDERA PRECAUCION AMARILLA Y NEGRA S/LEYENDA 50X70",
        "precio": 8500
    },
    "96100": {
        "nombre": "TAPETE ANTIFATIGA ERGONOMICO 0,65 X 1,10",
        "precio": 187000
    },
    "90151": {
        "nombre": "POSTE DEMARCATORIO C/REFLECTIVO Y BASE COMA 115cm",
        "precio": 165500
    },
    "901543": {
        "nombre": "PROTECTOR LIBUS FACIAL PLANO POLIC.INCOL",
        "precio": 24000
    },
    "901609": {
        "nombre": "TAPONES AUDITIV.LIBUS QUAMTUM DETECTABLE",
        "precio": 4500
    },
    "901841": {
        "nombre": "MENTONERA LIBUS TEXTIL SIMPLE",
        "precio": 7000
    },
    "90190": {
        "nombre": "JUEGO DE CARTELERIA",
        "precio": 546500
    },
    "901932": {
        "nombre": "AURICULAR D COPA LIBUS P/ADOSAR A CASCO",
        "precio": 192500
    },
    "90199": {
        "nombre": "TARJETAS DE BLOQUEO DE EQUIPOS (BLOCK X30)",
        "precio": 28000
    },
    "90200": {
        "nombre": "KIT PARA CONTROL DE DESRRAMES (ABSORCION 35 L)",
        "precio": 877500
    },
    "902003": {
        "nombre": "MENTONERA LIBUS P/CASCO 15MM C/GANCHO",
        "precio": 14500
    },
    "90201": {
        "nombre": "ABSORVENTE DIATOM 10 KG GRANULADO MEDIO",
        "precio": 30000
    },
    "90202": {
        "nombre": "ABSORVENTE DIATOM 20KG GRANULADO MEDIO",
        "precio": 50500
    },
    "90203": {
        "nombre": "BARRERA DIATOM 8 CM X 1.2",
        "precio": 23500
    },
    "90210": {
        "nombre": "BANDEJA ANTIDERRAME TIPO PALLET - PAMPERO",
        "precio": 873000
    },
    "902412": {
        "nombre": "ARNES LIBUS MILENIUM CREMALL.P/CASC.6ANC",
        "precio": 52000
    },
    "902414": {
        "nombre": "ARNES LIBUS MILENIUM CREMALLERA PLAST.4A",
        "precio": 18500
    },
    "902415": {
        "nombre": "ARNES LIBUS MILENIUM SIMPLE P/CASCO 4 AN",
        "precio": 8500
    },
    "902438": {
        "nombre": "SOPORTE PROTECTOR FACIAL LIBUS PLANO",
        "precio": 36500
    },
    "902461": {
        "nombre": "KIT FORESTAL",
        "precio": 387500
    },
    "902462": {
        "nombre": "KIT LIBUS JARDINERO",
        "precio": 179500
    },
    "902493": {
        "nombre": "ADAPTADOR CASCO FACIAL AUDITIVO MILENIUM",
        "precio": 53000
    },
    "902495": {
        "nombre": "ADAPTADOR LIBUS CASCOS/AUD/FACIAL",
        "precio": 66500
    },
    "902660": {
        "nombre": "KIT LIBUS MECANIZADO LIVIANO",
        "precio": 179500
    },
    "902661": {
        "nombre": "KIT LIBUS HERRAMIENTAS DE CORTE CONJ.FAC",
        "precio": 149500
    },
    "902813": {
        "nombre": "KIT LIBUS DESMALEZADOR CONJ.FACIAL+MALLA",
        "precio": 101000
    },
    "902877": {
        "nombre": "PROTECTOR AUDITIVO MULTIPROPOSITO C/BANDA TEXTIL ALTERNATIVE",
        "precio": 36000
    },
    "902882": {
        "nombre": "MASCARA SOLDADOR FOTOSENSIBLE STRONG WELDER - SERIE 1000 - LIBUS",
        "precio": 184000
    },
    "902885": {
        "nombre": "MASCARA DE SOLDADOR STRONG WELDER - SERIE 500 (S/VIDRIOS) - LIBUS",
        "precio": 38500
    },
    "90300": {
        "nombre": "BIDON PLASTICO P/COMBUSTIBLE 10 Lts",
        "precio": 106500
    },
    "90301": {
        "nombre": "BIDON DE PLASTICO P/COMBUSTIBLE 20 Lts ANTIVENTEO",
        "precio": 171500
    },
    "903793": {
        "nombre": "KIT ADAPTADOR P/CASCO P/MASCARA DE SOLDADOR STRONG WELDER",
        "precio": 24500
    },
    "904063": {
        "nombre": "LAMPARA MINERA L-6A CON CARGADOR - LIBUS",
        "precio": 1798500
    },
    "904123": {
        "nombre": "MENTONERA YUGULAR 4P 15MM - LIBUS",
        "precio": 19000
    },
    "9050100": {
        "nombre": "GUANTE PARA BOMBERO",
        "precio": 59000
    },
    "90519": {
        "nombre": "CUELLO TERMICO MICROFIBRA PRIMERA PIEL - (UNICO)",
        "precio": 12000
    },
    "90520": {
        "nombre": "PASAMONTAÑA TERMICA - PRIMERA PIEL",
        "precio": 11000
    },
    "90521": {
        "nombre": "GUANTE TERMICO - PRIMERA PIEL",
        "precio": 9500
    },
    "90522": {
        "nombre": "GUANTE TERMICO - SOFTSHELL (L-XXL)",
        "precio": 53000
    },
    "90527": {
        "nombre": "ESTRIBO ANTITRAUMA PARA ARNES",
        "precio": 45000
    },
    "90528": {
        "nombre": "ESTRIBO PARA HERRAMIENTAS",
        "precio": 30500
    },
    "90530": {
        "nombre": "KIT RESCATE 4X4",
        "precio": 170000
    },
    "90531": {
        "nombre": "JUEGO DE TACOS BLOQUEADORES",
        "precio": 122000
    },
    "90532": {
        "nombre": "ESLINGA DE CARGA PARA REMOLQUE 4X4 - CARGA 9000KG - ANCHO 80MM",
        "precio": 75000
    },
    "90533": {
        "nombre": "ESLINGA DE CARGA PARA REMOLQUE PLANA CARGA 5000KG - ANCHO 50MM",
        "precio": 50500
    },
    "90534": {
        "nombre": "ESLINGA DE POLIESTER PLANA PARA REMOLQUE 4X4 - ANCHO 50MM",
        "precio": 53000
    },
    "90535": {
        "nombre": "TRAKA TRAKA PESADO 3TN",
        "precio": 44000
    },
    "90536": {
        "nombre": "TRAKA TRAKA PESADO 5TN",
        "precio": 58500
    },
    "90538": {
        "nombre": "MAMELUCO ANTIESTATICO C/RECORTES RESPIRABLES - (XS-3XL)",
        "precio": 119000
    },
    "90614": {
        "nombre": "DELANTAL CUERO DESCARNE ESTANDAR (55X85cm)",
        "precio": 20500
    },
    "90616": {
        "nombre": "DELANTAL DESCARNE ESTANDAR PAMPERO REFUERZO PLOMADO (55X85cm)",
        "precio": 28500
    },
    "90749": {
        "nombre": "BANDERA ARGENTINA 224 S 140 cm MEDIDA OFICIAL IRAM -",
        "precio": 46000
    },
    "90838": {
        "nombre": "GUANTE ANTICORTE ALIMENTICIO 838 - MAPA (7-10)",
        "precio": 18500
    },
    "90901": {
        "nombre": "DELANTAL PVC COBERTURA PESADO",
        "precio": 22500
    },
    "90902": {
        "nombre": "DELANTAL PVC COBERTURA PESADO BLANCO DE 0.9 X 1.2 M",
        "precio": 29000
    },
    "90906": {
        "nombre": "DELANTAL PVC FILM CRISTAL",
        "precio": 13500
    },
    "90908": {
        "nombre": "DELANTAL PVC LIVIANO ECO ENTALADO LANCO DE 0.75X1",
        "precio": 16000
    },
    "90910": {
        "nombre": "DELANTAL CUERO DESCARNE PREMIUM CON REFUERZO CUERO",
        "precio": 37000
    },
    "90911": {
        "nombre": "DELANTAL CUERO DESCARNE PREMIUM CON REFUERZO GOMA PLOMADA",
        "precio": 39500
    },
    "90912": {
        "nombre": "POLAINA DESCARNE SOLDADOR",
        "precio": 17500
    },
    "90913": {
        "nombre": "MANGA TIPO HOMBRERA - DESCARNE X PAR",
        "precio": 24000
    },
    "90915": {
        "nombre": "GORRO DESCARNE SOLDADOR",
        "precio": 11000
    },
    "90918": {
        "nombre": "POLAINAS PREMIUM ENVOLVENTE - VELCRO PESADO",
        "precio": 24000
    },
    "90921": {
        "nombre": "CAMPERA CUERO DESCARNE PAMPERO - 3XL",
        "precio": 128000
    },
    "90922": {
        "nombre": "PANTALÓN SOLDADOR DESCARNE - 3XL",
        "precio": 117000
    },
    "90924": {
        "nombre": "RODILLERA CUERO DESCARNE CON AJUSTE ELASTIZADO",
        "precio": 46500
    },
    "91001": {
        "nombre": "GUANTE DESCARTALBE DE LATEX (CAJA X 100)",
        "precio": 18000
    },
    "91002": {
        "nombre": "GUANTE DESCARTABLE NITRILO",
        "precio": 7500
    },
    "91003": {
        "nombre": "COFIAS DE TEJIDO DE PP (X100)",
        "precio": 11000
    },
    "91004": {
        "nombre": "BARBIJO TRICAPA - ANMAT",
        "precio": 130
    },
    "91005": {
        "nombre": "GUANTE DESCARTALBE NITRILO PP",
        "precio": 20000
    },
    "91006": {
        "nombre": "GUANTE DESCARTABLE NITRILO NEGRO PETROLERO (CAJA X 100) (S-XL)",
        "precio": 22500
    },
    "91007": {
        "nombre": "GUANTE DESCARTABLE VINILO (CAJA X 100) - (S-XL)",
        "precio": 11500
    },
<<<<<<< HEAD
    "90000": {
        "nombre": "BOTIQUIN MEDIANO DE CHAPA CON 28 ELEMENTOS",
        "precio": 305000
    },
    "90001": {
        "nombre": "BOTIQUIND CHICO",
        "precio": 45000
    },
    "90002": {
        "nombre": "90002 BOTIQUIN MEDIANO",
        "precio": 234000
    },
    "90003": {
        "nombre": "BOTIQUIN GRANDE",
        "precio": 441500
    },
    "90014": {
        "nombre": "CINTA ANTIDESLIZANTE FOTOLUMINICENTE 5x18Mtrs NEGRO C/BANDA",
        "precio": 36000
    },
    "90017": {
        "nombre": "CINTA ANTIDESLIZANTE 1´´ X 18 Mtrs - CEBRADA AMARILLA NEGRA",
        "precio": 20000
    },
    "90020": {
        "nombre": "CAMILLA PRIMEROS AUXILIOS - HOMOLOGADA POR ANMAT",
        "precio": 582500
    },
    "900473": {
        "nombre": "TAPONES AUDITIV.LIBUS QUANTUM ENDOAURAL",
        "precio": 2000
    },
    "900478": {
        "nombre": "AURICULAR LIBUS TIPO COPA MOD.BAJA ATENU",
        "precio": 80000
    },
    "900481": {
        "nombre": "AURICULAR LIBUS L-320 TIPO COPA P/ADOSAR",
        "precio": 85500
    },
    "900486": {
        "nombre": "AURICULAR LIBUS TIPO COPA TIPO VINCHA ME",
        "precio": 101500
    },
    "900487": {
        "nombre": "AURICULAR LIBUS TIPO COPA P/ADOSAR CASCO",
        "precio": 115500
    },
    "900488": {
        "nombre": "AURICULAR D COPA LIBUS TIPO VINCHA MOD.A",
        "precio": 166500
    },
    "90097": {
        "nombre": "HOJAS PARA CUTTER SEGUMAX 3550 MARTOR (REPUESTO X 10U)",
        "precio": 146500
    },
    "90098": {
        "nombre": "HOJAS PARA CUTTER MAXISAFE MARTOR",
        "precio": 149000
    },
    "90099": {
        "nombre": "CUTTER DE SEGURIDA MARTOR - SECUMAX 350",
        "precio": 206500
    },
    "90100": {
        "nombre": "CUTTER DE SEGURIDA MARTOR RETRACTIL- MAXISAFE 101899",
        "precio": 221500
    },
    "90104": {
        "nombre": "LINTERNA PARA CABEZA RESCATISTA",
        "precio": 24500
    },
    "90108": {
        "nombre": "CINTA DOBLE FAZ PRECAUCION",
        "precio": 10000
    },
    "90119": {
        "nombre": "SOPORTE DE CADENAS PARA CONOS",
        "precio": 5000
    },
    "90121": {
        "nombre": "BANDERITA SEÑAL PELIGRO",
        "precio": 331000
    },
    "90122": {
        "nombre": "VASITO PORTA CADENA PLASTICA",
        "precio": 5500
    },
    "90128": {
        "nombre": "LOMO DE BURRO C/PASACABLE 2 CANALES",
        "precio": 121500
    },
    "901374": {
        "nombre": "AURICULAR LIBUS TIPO COPA MOD.ALTERNATIV",
        "precio": 23500
    },
    "901383": {
        "nombre": "ARNES LIBUS A CREMALLERA P/PROTECTOR FAC",
        "precio": 98500
    },
    "901389": {
        "nombre": "PROTECTOR LIBUS FACIALMALLA PLAST.FOREST",
        "precio": 24500
    },
    "90139": {
        "nombre": "LOMO DE BURRO EN BLOQUES 4 TRAMOS",
        "precio": 351000
    },
    "90140": {
        "nombre": "LOMO DE BURRO CEBRADO",
        "precio": 216500
    },
    "90142": {
        "nombre": "TACHA REDUCTOR DE VELOCIDAD",
        "precio": 31500
    },
    "90143": {
        "nombre": "TOPE DE ESTACIONAMIENTO 0.50 Mtrs",
        "precio": 100500
    },
    "90144": {
        "nombre": "ESPEJO PARABOLICO 60cm",
        "precio": 222000
    },
    "90145": {
        "nombre": "BALIZA TRIANGULAR DE SEGURIDAD DOBLE APOYO",
        "precio": 45000
    },
    "90147": {
        "nombre": "BALIZA LUZ INTERMITENTE CON PANEL SOLAR RECARGABLE S/CONOS",
        "precio": 62000
    },
    "90148": {
        "nombre": "BASTON LINTERNA LUMINOSO 55CM S/ PILAS",
        "precio": 53000
    },
    "90150": {
        "nombre": "CHAPA BALIZA",
        "precio": 14000
    },
    "93000": {
        "nombre": "93000 MALLA PLASTICA",
        "precio": 64500
    },
    "93010": {
        "nombre": "OVEROL DE PROTECCION 4510 - 3M - (M-2XL)",
        "precio": 55500
    },
    "93013": {
        "nombre": "OVEROL TYCHEM CON CAPUCHA AMARILLO COSTURAS TERMOSELLADAS",
        "precio": 63000
    },
    "93020": {
        "nombre": "OVEROL TYVEK - (M-2XL)",
        "precio": 24000
    },
    "93022": {
        "nombre": "OVEROL TYVEK",
        "precio": 41500
    },
    "U11105001": {
        "nombre": "REMERA TÉRMICA MICROFIBRA",
        "precio": 22500
    },
    "511106004": {
        "nombre": "CAMPERA DE SOFTSHELL AURA",
        "precio": 64500
    },
    "511106005": {
        "nombre": "CHALECO DE SOFTSHELL AURA",
        "precio": 58000
    },
    "U12105001": {
        "nombre": "PANTALÓN TERMICO PRIMERA PIEL MICROFIBRA",
        "precio": 22500
    },
    "113109009": {
        "nombre": "CAMPERA ANORAK TERMICA TRK.",
        "precio": 62000
=======
    "93000": {
        "nombre": "93000 MALLA PLASTICA",
        "precio": 64500
    },
    "93010": {
        "nombre": "OVEROL DE PROTECCION 4510 - 3M - (M-2XL)",
        "precio": 55500
    },
    "93013": {
        "nombre": "OVEROL TYCHEM CON CAPUCHA AMARILLO COSTURAS TERMOSELLADAS",
        "precio": 63000
    },
    "93020": {
        "nombre": "OVEROL TYVEK - (M-2XL)",
        "precio": 24000
    },
    "93022": {
        "nombre": "OVEROL TYVEK",
        "precio": 41500
    },
    "92125": {
        "nombre": "GUANTE ANTICORTE LATEX - KROFLEX 840 - MAPA - 10",
        "precio": 44000
    },
    "92131": {
        "nombre": "G- NITRILO ACRILO FOLCADO (7-11)",
        "precio": 5500
    },
    "92132": {
        "nombre": "GUANTE GRIP & PROOF ULTRANE 526 - MAPA  - (8-11)",
        "precio": 29000
    },
    "92134": {
        "nombre": "GUANTE NITRILO TITAL 388-MAPA-9",
        "precio": 18000
    },
    "92136": {
        "nombre": "GUANTE TECHNIC MIX ALTO 415 - MAPA - (7-11)",
        "precio": 12000
    },
    "921361": {
        "nombre": "GUANTE TECHNIC ULTRANE 450- MAPA - 10",
        "precio": 29000
    },
    "92145": {
        "nombre": "GUANTE NO DROP 182 LATEX NATURAL NARANJA FOLCADO SATINADO",
        "precio": 6500
    },
    "92150": {
        "nombre": "GUANTE LATEX NATURAL FLOCADO VITAL 124 - MAPA - (7 - 10)",
        "precio": 5500
    },
    "92154": {
        "nombre": "GUANTE DE LATEX HARPON 321 - MAPA - 10",
        "precio": 47500
    },
    "92170": {
        "nombre": "GUANTE NITRILO C/PUÑO ELASTIZADO DEXILITE 383 - MAPA - 8",
        "precio": 33500
    },
    "92171": {
        "nombre": "GUANTE NITRILO TITANLITE 396 - MAPA - (7-9)",
        "precio": 18000
    },
    "92174": {
        "nombre": "GUANTE TRICOTADO LATEX/ ALGODON ENDURO 328 - MAPA (8-10)",
        "precio": 13500
    },
    "92180": {
        "nombre": "GUANTE BAJA TEMPERATURA TEMP ICE 700 - MAPA - (7-10)",
        "precio": 44000
    },
    "92181": {
        "nombre": "GUANTE ALTA TEMPERATURA -TEMP DEX 710 - MAPA - (7-11)",
        "precio": 28500
    },
    "92182": {
        "nombre": "GUANTE EXTREMO ESTANCO BLANCO - TEMP COOK 476 - MAPA - 11",
        "precio": 408000
    },
    "92190": {
        "nombre": "FARO BUSCAHUELLA P/12V -",
        "precio": 88000
    },
    "92001": {
        "nombre": "GUANTE DIELECTRICO 2500 WATS",
        "precio": 109500
    },
    "92002": {
        "nombre": "GE-0- GUANTE USO ELECTRICO 5000 V DE CAUCHO TENSION USO 1000V",
        "precio": 137000
    },
    "92003": {
        "nombre": "GE-01 - GUANTE USO ELECTRICO 10000V DE CAUCHO TENSION USO 7500V",
        "precio": 192000
    },
    "92004": {
        "nombre": "GE-02-10 GUANTE USO ELECTRICO 20000 V DE CAUCHO TENSION USO 7500V",
        "precio": 428000
    },
    "92101": {
        "nombre": "GUANTE LATEX DOMESTICO ECO - L",
        "precio": 3000
    },
    "92105": {
        "nombre": "GUANTE POLIURETANO STREETCH ULTRANE 549 - MAPA - (7-10)",
        "precio": 5000
    },
    "92108": {
        "nombre": "GUANTE POLIRETANO ULTRANE 548 - MAPA (7-10)",
        "precio": 5000
    },
    "92114": {
        "nombre": "GUANTE ULTRANO 553 STREECH VENTILADO - MAPA (7-10)",
        "precio": 11500
    },
    "92120": {
        "nombre": "Guante Krytech 586- gte tejido anticorte",
        "precio": 25000
    },
    "92121": {
        "nombre": "GUANTE ANTICORTE NITRILO - KRYNIT 528 - MAPA - (8-11)",
        "precio": 64500
    },
    "136156004": {
        "nombre": "MAMELUCO DESCART.IND.LAMINADO PAMPERO",
        "precio": 10500
    },
    "136156005": {
        "nombre": "MAMELUCO HOBBISTA RESPIRABLE PAMPERO",
        "precio": 6000
    },
    "136517008": {
        "nombre": "PROTECTOR LUMBAR PAMPERO",
        "precio": 22500
    },
    "424106000": {
        "nombre": "ZUECO DEL MAR",
        "precio": 32000
    },
    "424106001": {
        "nombre": "ZAPATILLA PALERMO",
        "precio": 5120
    },
    "924106012": {
        "nombre": "SANDALIA LARA",
        "precio": 36000
    },
    "924106013": {
        "nombre": "ZAPATILLA ARI",
        "precio": 35500
    },
    "143106000": {
        "nombre": "MEDIA INVISIBLE MELANGE",
        "precio": 4900
    },
    "143122003": {
        "nombre": "MEDIA CAÑA 3/4 CAMUFLADA (PX3)",
        "precio": 21500
    },
    "143122006": {
        "nombre": "MEDIA CAÑA 3/4 COMBINADA (PX3)",
        "precio": 18500
    },
    "143122007": {
        "nombre": "CAÑA INVISIBLE LISA SIMPLE TOALLA. ALGODÓN C LYCRA PAX3",
        "precio": 16000
    },
    "143122002": {
        "nombre": "MEDIA CAÑA 3/4 ALGODÓN TOALLA (PX3)",
        "precio": 18000
    },
    "143122008": {
        "nombre": "CAÑA INVISIBLE RAYADA MUJER PAX3",
        "precio": 900
    },
    "143122009": {
        "nombre": "BALERINA MUJER",
        "precio": 4700
    },
    "143122108": {
        "nombre": "MEDIA TOALLA ALGODON CALA BAJA",
        "precio": 5200
    },
    "143122109": {
        "nombre": "MEDIA MUJER CAÑA BAJA ALGODON Y TOALLA PAX3",
        "precio": 4900
    },
    "143122110": {
        "nombre": "MEDIA CAÑA 3/4 SIN TOALLA - RAYAS puño morley",
        "precio": 5500
    },
    "143122111": {
        "nombre": "MEDIA CAÑA 3/4 SIN TOALLA - LISA puño morley",
        "precio": 5500
    },
    "143128000": {
        "nombre": "MEDIA TÉRMICA BÁSICA",
        "precio": 9500
    },
    "143128001": {
        "nombre": "MEDIA DE MICROFIBRA 3-4",
        "precio": 220
    },
    "143128003": {
        "nombre": "MEDIA CAÑA BAJA MICROFIBRA (PX3)",
        "precio": 5200
    },
    "143128004": {
        "nombre": "MEDIA MICROFIBRA PAMPERO PAX3",
        "precio": 18000
    },
    "143128005": {
        "nombre": "MEDIA CAÑA 3/4 MICROFIBRA (PX3)",
        "precio": 18500
    },
    "143128006": {
        "nombre": "MEDIA CAÑA BAJA CON HILO DE PLATA",
        "precio": 11500
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "136533000": {
        "nombre": "ARNES PREMIUM (SIN CABO DE VIDA)",
        "precio": 94500
    },
    "136533001": {
        "nombre": "ARNES ESTANDAR (SIN CABO DE VIDA)",
        "precio": 54500
    },
    "136533002": {
        "nombre": "CABO DE AMARRE PAMPERO C/AMORTIG. CAIDA 1.5MTS",
        "precio": 48000
    },
    "136533003": {
        "nombre": "CABO DE AMARRE PAMPERO SUJECIÓN REGULABLE DE 1.5 MT MOSQUETON FORJADO ESTANDAR",
        "precio": 45000
    },
    "136533005": {
        "nombre": "ARNES CON TOMA FRONTAL",
        "precio": 103500
    },
    "136533006": {
        "nombre": "CABO DE AMARRE ELASTIZADO DOBLE",
        "precio": 106000
    },
    "136533008": {
        "nombre": "CABO MOSQUETON 55- AMARRE SIMPLE C/AMORTIGUACION",
        "precio": 69000
    },
    "136533009": {
        "nombre": "SILLETA EN SOGA PARA TRABAJO EN ALTURA",
        "precio": 267500
    },
    "136533010": {
        "nombre": "GUINDOLA PARA TRABAJO EN ALTURA CON SUJECION DE CINTURA",
        "precio": 282500
    },
    "136533011": {
        "nombre": "CABO DE AMARRE ESPECIAL ELASTIZADO DOBLE - MOSQUETON 110",
        "precio": 395000
    },
    "136533012": {
        "nombre": "LINEA DE VIDA EN SOGA 13MM X 50M CON MOSQUETON 55",
        "precio": 366500
    },
    "136533013": {
        "nombre": "CABO DE AMARRE SUJECION 1,5MT. MOSQUETON FORJADO",
        "precio": 56500
    },
    "136533015": {
        "nombre": "SALVACAIDAS AC INOX CUERDA 13MM CON BLOQUEO SECUNDARIO",
        "precio": 460000
    },
    "134000003": {
        "nombre": "GUANTE HOBBISTA LISO",
        "precio": 1000
    },
    "134000004": {
        "nombre": "GUANTE HOBBISTA MOTEADO",
        "precio": 1000
    },
    "134000007": {
        "nombre": "GUANTE DOBLE FAZ ORO",
        "precio": 2000
    },
    "134000011": {
        "nombre": "GUANTE PINTOR",
        "precio": 1500
    },
    "134000012": {
        "nombre": "GUANTE ARMADOR",
        "precio": 1500
    },
    "134000016": {
        "nombre": "GUANTE SPECTRA",
        "precio": 21500
    },
    "134000018": {
        "nombre": "GUANTE KEVLAR MOTEADO G7",
        "precio": 12500
    },
    "134000021": {
        "nombre": "GUANTE KEVLAR ACERO G8",
        "precio": 25000
    },
    "134000027": {
        "nombre": "GUANTE TERRYCLOTH KEVLAR 28CM",
        "precio": 22500
    },
    "134000028": {
        "nombre": "GUANTE TERRYCLOTH KEVLAR DOBLE ACOLCHADO PUÑO DE CUERO",
        "precio": 86000
    },
    "134000035": {
        "nombre": "GUANTE TERRY/KEVLAR ALG.ACOLCH.PUÑ.CUERO",
        "precio": 31500
    },
    "134000038": {
        "nombre": "MANGA TERRY/KEVLAR 45CM/PUÑ.C/ABROJ.",
        "precio": 32500
    },
    "134000040": {
        "nombre": "GUANTE BAÑO-MASAJE G7",
        "precio": 35500
    },
    "134115000": {
        "nombre": "GUANTE MEDIO PASEO VAQUETA AMARILLO PAMP",
        "precio": 5700
    },
    "134115001": {
        "nombre": "GUANTE MEDIO PASEO COMB. VAQ/DESC.PAMPER",
        "precio": 6000
    },
    "134121016": {
        "nombre": "GUANTE GRIP ASPERO | CON PUÑO ELASTIZADO",
        "precio": 8500
    },
    "134121019": {
        "nombre": "GUANTE GRIP ASPERO 40cm",
        "precio": 10500
    },
    "134122001": {
        "nombre": "GUANTE PARANÁ",
        "precio": 1000
    },
    "134122002": {
        "nombre": "GUANTE ECO MOTEADO",
        "precio": 1000
    },
    "134136000": {
        "nombre": "GUANTE CUERO AMERICANO PURO DESCARNE",
        "precio": 4200
    },
    "134136001": {
        "nombre": "GUANTE AMERICANO PUÑO CORTO COMB.VAQ/DES",
        "precio": 7500
    },
    "134136002": {
        "nombre": "GUANTE AMERICANO PUÑO CORTO VAQUETA PAMP",
        "precio": 8500
    },
    "134136005": {
        "nombre": "GUANTE DE CUERO SOLDADOR",
        "precio": 13500
    },
    "134136007": {
        "nombre": "GUANTE VAQUETA COBERTOR DIELECTRICO P/LARGO -12",
        "precio": 23000
    },
    "134500007": {
        "nombre": "GUANTE FORESTAL MOTEADO",
        "precio": 2000
    },
    "134533008": {
        "nombre": "GUANTE TERRYCLOTH INDUSTRIAL MOTEADO",
        "precio": 2900
    },
    "134533009": {
        "nombre": "GUANTE INDUSTRIAL LISO",
        "precio": 1000
    },
    "134533010": {
        "nombre": "GUANTE INDUSTRIAL MOTEADO",
        "precio": 1500
    },
    "134533012": {
        "nombre": "GUANTE INDUSTRIAL LAMINADO",
        "precio": 2000
    },
    "134533013": {
        "nombre": "GUANTE TERRYCLOTH HOBBISTA LISO",
        "precio": 2000
    },
    "134533014": {
        "nombre": "GUANTE TERRYCLOTH HOBBISTA MOTEADO",
        "precio": 2500
    },
    "134533015": {
        "nombre": "GUANTE TERRYCLOTH INDUSTRIAL LISO",
        "precio": 2500
    },
    "134533016": {
        "nombre": "GUANTE TERRYCLOTH INDUSTRIAL MOTEADO",
        "precio": 2500
    },
    "134533017": {
        "nombre": "GUANTE TERRYCLOTH ABRIGO",
        "precio": 12000
    },
    "134533018": {
        "nombre": "GUANTE TERRYCLOTH INDUSTRIAL LAMINADO",
        "precio": 3000
    },
    "134534003": {
        "nombre": "GUANTE KEVLAR G7",
        "precio": 12000
    },
    "136106003": {
        "nombre": "GUANTE BIOTEC | TÉRMICO",
        "precio": 21000
    },
    "136106005": {
        "nombre": "GUANTE VIALTEC FLUO LISO AMARILLO",
        "precio": 2000
    },
    "136106007": {
        "nombre": "GUANTE VIALTEC FLUO MOTEADO AMARILLO",
        "precio": 2500
    },
    "136106009": {
        "nombre": "GUANTE QUEM NITRO ACRILICO NITRILO",
        "precio": 5000
    },
    "136106012": {
        "nombre": "GUANTE PAMPERO TRACTOR",
        "precio": 6500
    },
    "136106013": {
        "nombre": "GUANTE FRIGO TOUCH BAÑO PU",
        "precio": 3000
    },
    "136106014": {
        "nombre": "GUANTE PAMPERO NITRUR V",
        "precio": 4300
    },
    "136106016": {
        "nombre": "BANDOLERA REFLEX CONTINUO",
        "precio": 7000
    },
    "136106018": {
        "nombre": "BANDOLERA REFLEX REPARTIDO",
        "precio": 6500
    },
    "136121007": {
        "nombre": "CHALECO REFLECTIVO CLASE 1",
        "precio": 4400
    },
    "136121008": {
        "nombre": "CHALECO REFLECTIVO CLASE 2",
        "precio": 4500
    },
    "130121000": {
        "nombre": "DELANTAL PVC",
        "precio": 20500
    },
    "136101000": {
        "nombre": "CHALECO MINERO CON REFELCTIVOS",
        "precio": 64000
    },
    "136121502": {
        "nombre": "BANDOLERA PREMIUM",
        "precio": 14000
    },
<<<<<<< HEAD
    "136121503": {
        "nombre": "BANDOLERA SUPER REFLEX CON LUCES LED",
        "precio": 56500
    },
    "111121012": {
        "nombre": "TRAJE DE LLUVIA VIAL STYLE",
        "precio": 156500
=======
    "1000211": {
        "nombre": "MAMELUCO IGNIFUGO CONTRATISTA NOMEX - 4,5 (PETROLERO) - (S-XL)",
        "precio": 295500
    },
    "1000325": {
        "nombre": "MAMELUCO IGNIFUGO LIVIANO C/REFLECTIVO - 4.5OZ NOMES (2XL-4XL)",
        "precio": 316500
    },
    "1000326": {
        "nombre": "MAMELUCO IGNIFUGO INDUSTRIAL C/REFLECTIVO - 6OZ - NOMEX (2XL-4XL)",
        "precio": 389000
    },
    "1000330": {
        "nombre": "MAMELUCO ARCO ELECTRICO CLASE 1 - 6.5OZ DURAPRO AZUL - (L-XL)",
        "precio": 346000
    },
    "1000415": {
        "nombre": "MAMELUCO ECO FIRE IGNIFUGADO 8OZ NAVY (S-XL)",
        "precio": 273000
    },
    "100223": {
        "nombre": "CAMPERA IGNIFUGA JUPITER - (S-XL)",
        "precio": 323000
    },
    "100263": {
        "nombre": "CAMPERA IGNIFUGA SOFTSHELL INDUSTRIAL - NOMEX (XS-3XL)",
        "precio": 513500
    },
    "100264": {
        "nombre": "CAMPERA LIVIANA TERMICA IGNIFUGA - 4.5oz - NOMEX (2XL-4XL)",
        "precio": 277000
    },
    "100312": {
        "nombre": "CAMISA IGNIFUGA - 6OZ - NOMEX AZUL (34-52)",
        "precio": 202000
    },
    "100313": {
        "nombre": "CAMISA IGNIFUGA - 4.5 OZ NOMEX (36-42)",
        "precio": 171500
    },
    "100350": {
        "nombre": "CAMISA FLASH ARCO ELECTRICO CLASE 1 - 6.5OZ- DURAPRO AZUL (36-42)",
        "precio": 179500
    },
    "100360": {
        "nombre": "CAMISA `NORAI`ANTIACIDA - (36-48)",
        "precio": 58500
    },
    "100361": {
        "nombre": "GUARDAPOLVO `NORAI`ANTIACIDO - (S-XL)",
        "precio": 99000
    },
    "100422": {
        "nombre": "PANTALÓN IGNIFUGO - 6OZ - NOMEX AZUL- (36-42)",
        "precio": 225500
    },
    "100423": {
        "nombre": "PANTALÓN IGNIFUGO - 4.5OZ - NOMEX (34-44)",
        "precio": 175500
    },
    "100450": {
        "nombre": "PANTALÓN FLASH ARCO ELECTRICO CLASE 1- 6.5OZ- DURAPRO AZUL (36-42)",
        "precio": 203500
    },
    "100460": {
        "nombre": "PANTALÓN NORAI ANTIACIDO (36-60)",
        "precio": 60000
    },
    "100556": {
        "nombre": "BUZO FRIZADO PESADO IGNIFUGO - )36-48)",
        "precio": 133000
    },
    "100566": {
        "nombre": "REMERA TERMICA MANGA LARGA INTERIOR IGNIFUGA - (36-48)",
        "precio": 60500
    },
    "100576": {
        "nombre": "CHOMBA JERSEY MANGA LARGA IGNIFUGA - (36-48)",
        "precio": 88500
    },
    "100686": {
        "nombre": "CALZONCILLO LARGO IGNIFUGO - (36-48)",
        "precio": 60500
    },
    "11600000": {
        "nombre": "PANTALÓN DE TRABAJO DE POLIESTER (SIMIL ANTIACIDO) AZUL MARINO",
        "precio": 31500
    },
    "11610000": {
        "nombre": "CAMISA DE TRABAJO DE POLIESTER (SIMIL ANTIACIDIO)",
        "precio": 31500
    },
    "11870000": {
        "nombre": "DELANTAL JEAN 14OZ",
        "precio": 12500
    },
    "531617": {
        "nombre": "PANTALÓN PRIMERA PIEL ECONOMICO ´CALIMA´POLIESTER BLANCO",
        "precio": 17500
    },
    "531631": {
        "nombre": "CAMISETA PRIMERA PIEL ECONOMICO ´CALIMIA´POLIESTER - BLANCO",
        "precio": 17000
    },
    "U45106006": {
        "nombre": "BOLSO PORTA HERRAMIENTAS HERCULES INDUSTRIAL",
        "precio": 89500
    },
    "U45106007": {
        "nombre": "BOLSO PORTA HERRAMIENTAS MINERO PAMPERO PISO RIGIDO",
        "precio": 157000
    },
    "U45106008": {
        "nombre": "BOLSO PORTA MAQUINAS HERRAMIENTAS GLADIADOR PAMPERO",
        "precio": 129000
    },
    "U45106009": {
        "nombre": "PORTA HERRAMIENTAS ARQUITECTO - LAPIZ Y CUTTER PAMPERO",
        "precio": 37500
    },
    "U45106010": {
        "nombre": "PORTA HERRAMIENTAS FUNDA PARA BALDE PAMPERO",
        "precio": 32000
    },
    "U45106011": {
        "nombre": "PORTA HERRAMIENTAS CLAVERA DOBLE REFORZADO PAMPERO",
        "precio": 49500
    },
    "U45106012": {
        "nombre": "PORTA HERRAMIENTAS CONSTRUCTOR PAMPERO",
        "precio": 53500
    },
    "U45106013": {
        "nombre": "PORTA HERRAMIENTAS TALADRO - ATORNILLADOR PAMPERO",
        "precio": 63500
    },
    "U45106014": {
        "nombre": "PORTA HERRAMIENTAS DURLOCKERO DOBLE PAMPERO",
        "precio": 105000
    },
    "U45106015": {
        "nombre": "CINTURON TACTICO REFORZADO PARA PORTA HERRAMIENTAS PAMPERO",
        "precio": 20000
    },
    "U45106016": {
        "nombre": "CHALECO PORTA HERRAMIENTAS PAMPERO",
        "precio": 119000
    },
    "U45106017": {
        "nombre": "PORTA HERRAMIENTAS PAMPERO \"CINTA METRICA\"",
        "precio": 28000
    },
    "U45106018": {
        "nombre": "PORTA HERRAMIENTAS PAMPERO \"ELECTRICISTA\"",
        "precio": 39500
    },
    "U13106005": {
        "nombre": "CAMPERA VIALTEC IMPERMUABLE ROYAL",
        "precio": 341500
    },
    "134110001": {
        "nombre": "GUANTE HERCULES REFORZADO",
        "precio": 5500
    },
    "134110010": {
        "nombre": "GUANTE CUTEX MAX NITRO ANTICORTE",
        "precio": 49000
    },
    "134110050": {
        "nombre": "GUANTE ORCA INDUSTRIAL DOBLE NITRILO",
        "precio": 12000
    },
    "134110100": {
        "nombre": "GUANTE GLADIATOR ALTO IMPACTO",
        "precio": 45000
    },
    "134110101": {
        "nombre": "GUANTE MINERO COBERTURA TPR ANTICORTE",
        "precio": 50500
    },
    "134171010": {
        "nombre": "GUANTE CUTEX TOUCH ANTICORTE BAÑO PU",
        "precio": 18500
    },
    "143128007": {
        "nombre": "MEDIA CAÑA 3/4 CON HILO DE PLATA",
        "precio": 16000
    },
    "143128010": {
        "nombre": "MEDIA CAÑA INVISIBLE MICROFIBRA (PX3)",
        "precio": 16000
    },
    "143128011": {
        "nombre": "MEDIA CAÑA INVISIBLE CON HILO DE PLATA",
        "precio": 8500
    },
    "143128012": {
        "nombre": "CAÑA INVISIBLE MICROFIBRA MOULINE",
        "precio": 900
    },
    "143128100": {
        "nombre": "MEDIA TÉRMICA TÉCNICA",
        "precio": 11000
    },
    "143128102": {
        "nombre": "MEDIA TECNICA MICROFIBRA CON TOALLA PAX3",
        "precio": 6900
    },
    "111121013": {
        "nombre": "CAPA DE LLUVIA STORM VIAL",
        "precio": 61500
    },
    "136121504": {
        "nombre": "CHALECO REFLECTIVO VIALTEC",
        "precio": 26000
    },
    "136533004": {
        "nombre": "CINTURÓN LINDERO",
        "precio": 83500
    },
    "136533007": {
        "nombre": "CINTURÓN LINDERO CON CABO INCROPORADO",
        "precio": 84500
    },
    "90713": {
        "nombre": "KIT RESCATISTA DE ALTURA",
        "precio": 1343000
    },
    "952001": {
        "nombre": "MOSQUETON ESLABON CON TRABA A ROSCA",
        "precio": 20500
    },
    "952101": {
        "nombre": "CUERDA DE SEGURIDAD 11MM TRENZADA, DOBLE REVESTIMIENTO 50M",
        "precio": 7500
    },
    "952201": {
        "nombre": "CUERDA DE SEGURIDAD 13MM TRENZADA, TRIPLE CAMISA",
        "precio": 8000
    },
    "113109009": {
        "nombre": "CAMPERA ANORAK TERMICA TRK.",
        "precio": 62000
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "113109016": {
        "nombre": "CAMPERON TRUCKER CON POLAR MATELASEADO",
        "precio": 69500
    },
    "113118002": {
        "nombre": "CAMPERA COMBINADA FRISA/CIRE",
        "precio": 64000
    },
    "111101001": {
        "nombre": "MAMELUCO GABARDINA TERMICO",
        "precio": 175000
    },
    "111108000": {
        "nombre": "CHALECO BASICO H.POLAR C/BOLS.",
        "precio": 31500
    },
    "111108001": {
        "nombre": "CAMPERA BASICA H.POLAR C/BOLS.",
        "precio": 40000
    },
    "111108002": {
        "nombre": "BUZO BÁSICO MEDIO CIERRE POLAR",
        "precio": 36500
    },
    "111109005": {
        "nombre": "CHALECO BASICO TERMICO TRK.",
        "precio": 46000
    },
    "113211160": {
        "nombre": "CHALECO SOFTSHELL",
        "precio": 64500
    },
    "112109002": {
        "nombre": "PANTALÓN BASICO TERMICO TRK.",
        "precio": 58000
    },
    "113106102": {
        "nombre": "CAMPERÓN MINERO ANDES",
        "precio": 114500
    },
    "113106103": {
        "nombre": "CAMPERON  SOFTSHELL SUR",
        "precio": 87000
    },
    "113101004": {
        "nombre": "CAMPERA ANORAK TERMICA GABARDINA",
        "precio": 101000
    },
    "113106003": {
        "nombre": "CHALECO CIRE FORRER TAFE",
        "precio": 52500
    },
    "113106005": {
        "nombre": "CAMPERA CIRE MADRYN",
        "precio": 68000
    },
    "111128001": {
        "nombre": "ROMPEVIENTO BAGUAL RIPSTOP",
        "precio": 58500
    },
    "111157001": {
        "nombre": "ROMPEVIENTO TRENEL SILVER",
        "precio": 8880
    },
    "111157010": {
        "nombre": "ROMPEVIENTO CIRE EMBALSE",
        "precio": 30500
    },
    "111170000": {
        "nombre": "ROMPEVIENTO ESQUEL C/BOLSA SILVER",
        "precio": 31000
    },
<<<<<<< HEAD
    "123134024": {
        "nombre": "BOTIN TARCO",
        "precio": 89500
=======
    "511106004": {
        "nombre": "CAMPERA DE SOFTSHELL AURA",
        "precio": 64500
    },
    "511106005": {
        "nombre": "CHALECO DE SOFTSHELL AURA",
        "precio": 58000
    },
    "U12105001": {
        "nombre": "PANTALÓN TERMICO PRIMERA PIEL MICROFIBRA",
        "precio": 22500
    },
    "U11105001": {
        "nombre": "REMERA TÉRMICA MICROFIBRA",
        "precio": 22500
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "121134000": {
        "nombre": "BOTIN CONSTRUCTOR",
        "precio": 64000
    },
    "121134001": {
        "nombre": "ZAPATO CONSTRUCTOR",
        "precio": 63500
    },
    "121134002": {
        "nombre": "BOTINETA CAMPO - ELASTIZADA",
        "precio": 64000
    },
    "121134003": {
        "nombre": "BOTINETA PEHUAJO - C/CORDONES",
        "precio": 73500
<<<<<<< HEAD
=======
    },
    "123134024": {
        "nombre": "BOTIN TARCO",
        "precio": 89500
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "111173000": {
        "nombre": "REMERA TECNICA DE BAMBÚ",
        "precio": 58200
    },
    "111108006": {
        "nombre": "BUZO CACHI POLAR H.",
        "precio": 63900
    },
    "113106101": {
        "nombre": "CAMPERA MINERA C/REFLECTIVO UNISEX",
        "precio": 184000
    },
    "113211200": {
        "nombre": "CHALECO SALIN SOFTSHELL",
        "precio": 87400
    },
    "111106004": {
        "nombre": "CHOMBA PIQUE MAMBORETA",
        "precio": 12190
    },
    "113211143": {
        "nombre": "CAMPERA SOFTSHELL FITZROY H.",
        "precio": 57500
    },
    "113211144": {
        "nombre": "CAMPERA CHUSCHA SOFTSHELL",
        "precio": 55200
    },
    "113211145": {
        "nombre": "CAMPERA ACONCAGUA SOFTSHELL H.",
        "precio": 227700
    },
    "113211146": {
        "nombre": "CAMPERA SOFTSHELL RECLUS CAPUCHA DESMONTABLE",
        "precio": 58190
    },
    "113107005": {
        "nombre": "CAMPERA CANELON FUJI",
        "precio": 117300
    },
    "311105999": {
        "nombre": "REMERA TIMBO TÉRMICA AVANZADA ML H.",
        "precio": 25300
    },
    "311106000": {
        "nombre": "CAMISA PUELO H. M/C 2BOLS.SUPPLEX",
        "precio": 1650
    },
<<<<<<< HEAD
    "312530001": {
        "nombre": "BERMUDA ALGARROBO H. PAPER",
        "precio": 3470
    },
=======
    "313108000": {
        "nombre": "CAMPERA HUAPI COMB. SOFTSHELL",
        "precio": 5280
    },
    "313108001": {
        "nombre": "CAMPERA CASTOR WINDSHELL H.",
        "precio": 8670
    },
    "313111141": {
        "nombre": "CHALECO LOS MOLINOS H.MICROPOLAR",
        "precio": 72500
    },
    "313122000": {
        "nombre": "CHALECO CARATAI PESCA H.GABARDINA",
        "precio": 1300
    },
    "313128000": {
        "nombre": "CAMPERA SUR SKY",
        "precio": 184000
    },
    "312106001": {
        "nombre": "PANTALÓN NEUQUEN SUPLEX DESMONTABLE",
        "precio": 6300
    },
    "312106002": {
        "nombre": "PANTALÓN AMBAI TÉRMICO AVANZADO H.",
        "precio": 25300
    },
    "312106009": {
        "nombre": "PANTALÓN RUNNING 2",
        "precio": 3470
    },
    "313106000": {
        "nombre": "PANTALÓN CARGO ANDINO SECADO RAPIDO",
        "precio": 141700
    },
    "313106001": {
        "nombre": "CAMPERA BATEA MAHUIDA 3 EN 1",
        "precio": 227700
    },
    "313212106": {
        "nombre": "ROMPEVIENTOS EL BOLSON H.",
        "precio": 70900
    },
    "130121000": {
        "nombre": "DELANTAL PVC",
        "precio": 20500
    },
    "136101000": {
        "nombre": "CHALECO MINERO CON REFELCTIVOS",
        "precio": 64000
    },
    "136121502": {
        "nombre": "BANDOLERA PREMIUM",
        "precio": 14000
    },
    "136121503": {
        "nombre": "BANDOLERA SUPER REFLEX CON LUCES LED",
        "precio": 56500
    },
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "111109007": {
        "nombre": "MAMELUCO BASICO TERMICO TRK.",
        "precio": 114000
    },
    "111109020": {
        "nombre": "MAMELUCO TRUCKER MAT. 200gr",
        "precio": 108000
    },
    "111118000": {
        "nombre": "BUZO BASICO H.FRIZA O",
        "precio": 44000
    },
    "111118001": {
        "nombre": "BUZO BÁSICO MEDIO CIERRE FRISA",
        "precio": 44500
    },
    "111118002": {
        "nombre": "CAMPERA DARACT FRISA Y CIRE",
        "precio": 64500
    },
    "113211150": {
        "nombre": "CAMPERA SOFTSHELL 2020",
        "precio": 72000
    },
<<<<<<< HEAD
    "312106022": {
        "nombre": "PANTALÓN INACAHAUSI RIPSTOP",
        "precio": 89700
=======
    "111121012": {
        "nombre": "TRAJE DE LLUVIA VIAL STYLE",
        "precio": 156500
    },
    "311140008": {
        "nombre": "REMERA CONDOR H.M/C",
        "precio": 400
    },
    "311140009": {
        "nombre": "REMERA PACU HOMBRE",
        "precio": 8900
    },
    "311140010": {
        "nombre": "REMERA CORVINA NEGRA HOMBRE",
        "precio": 8990
    },
    "311140011": {
        "nombre": "REMERA DORADO  HOMBRE",
        "precio": 3400
    },
    "311140012": {
        "nombre": "REMERA DORADO M/LARGO HOMBRE",
        "precio": 1580
    },
    "311140013": {
        "nombre": "REMERA SURUBI HOMBRE",
        "precio": 1580
    },
    "311140014": {
        "nombre": "REMERA TRUCHA HOMBRE",
        "precio": 1580
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "311152002": {
        "nombre": "CAMISA INTI SECADO RAPIDO",
        "precio": 3470
    },
    "311161106": {
        "nombre": "CAMISA PUELO H. M/L 2BOLS.SUPPLEX",
        "precio": 4890
    },
    "311161107": {
        "nombre": "CAMISA CARCARAÑA M/C 2 BOLS.",
        "precio": 4560
    },
    "311221140": {
        "nombre": "REMERA POLO BERMEJO H.M/C",
        "precio": 1320
    },
    "311222140": {
        "nombre": "REMERA BASICA CARDIEL H. M/C",
        "precio": 1140
    },
    "311411141": {
        "nombre": "BUZO SAN ROQUE H.MICROPOLAR 1/2 CIERRE",
        "precio": 53200
    },
    "311611106": {
        "nombre": "CAMPERA SOFTSHELL H.",
        "precio": 24290
    },
    "311711101": {
        "nombre": "CHALECO PESCA H.",
        "precio": 19000
    },
<<<<<<< HEAD
    "312128002": {
        "nombre": "TRAJE DE BAÑO DUNA H. CINTURA",
        "precio": 890
    },
    "312131106": {
        "nombre": "PANT.QUEÑI H.SUPPLEX DESMONT.",
        "precio": 1420
    },
    "312106001": {
        "nombre": "PANTALÓN NEUQUEN SUPLEX DESMONTABLE",
        "precio": 6300
    },
    "312106002": {
        "nombre": "PANTALÓN AMBAI TÉRMICO AVANZADO H.",
        "precio": 25300
    },
    "312106009": {
        "nombre": "PANTALÓN RUNNING 2",
        "precio": 3470
    },
    "313106000": {
        "nombre": "PANTALÓN CARGO ANDINO SECADO RAPIDO",
        "precio": 141700
    },
    "313106001": {
        "nombre": "CAMPERA BATEA MAHUIDA 3 EN 1",
        "precio": 227700
    },
    "311140008": {
        "nombre": "REMERA CONDOR H.M/C",
        "precio": 400
    },
    "311140009": {
        "nombre": "REMERA PACU HOMBRE",
        "precio": 8900
    },
    "311140010": {
        "nombre": "REMERA CORVINA NEGRA HOMBRE",
        "precio": 8990
    },
    "311140011": {
        "nombre": "REMERA DORADO  HOMBRE",
        "precio": 3400
    },
    "311140012": {
        "nombre": "REMERA DORADO M/LARGO HOMBRE",
        "precio": 1580
    },
    "311140013": {
        "nombre": "REMERA SURUBI HOMBRE",
        "precio": 1580
    },
    "311140014": {
        "nombre": "REMERA TRUCHA HOMBRE",
        "precio": 1580
    },
    "311122000": {
        "nombre": "REMERA BASICA PETROHUE H.M/L",
        "precio": 1420
    },
    "313108000": {
        "nombre": "CAMPERA HUAPI COMB. SOFTSHELL",
        "precio": 5280
    },
    "313108001": {
        "nombre": "CAMPERA CASTOR WINDSHELL H.",
        "precio": 8670
    },
    "313111141": {
        "nombre": "CHALECO LOS MOLINOS H.MICROPOLAR",
        "precio": 72500
    },
    "313122000": {
        "nombre": "CHALECO CARATAI PESCA H.GABARDINA",
        "precio": 1300
    },
    "313128000": {
        "nombre": "CAMPERA SUR SKY",
        "precio": 184000
=======
    "312118001": {
        "nombre": "PANTALÓN RECLUS SOFTSHELL",
        "precio": 110400
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "341108000": {
        "nombre": "GORRO WINDSHELL ANATOMICO",
        "precio": 1090
    },
    "341108001": {
        "nombre": "GORRO WINDSHELL CON VISERA",
        "precio": 1100
    },
    "341141000": {
        "nombre": "GORRO CON VISERA",
        "precio": 21600
    },
    "341141001": {
        "nombre": "CUELLO DE POLAR",
        "precio": 16800
    },
    "341141002": {
        "nombre": "GORRO ANATOMICO POLAR",
        "precio": 21600
    },
    "342122000": {
        "nombre": "BUFF   MEDIDA 25X50",
        "precio": 470
    },
    "343108000": {
        "nombre": "GUANTES WINDSHELL",
        "precio": 18000
    },
<<<<<<< HEAD
    "313212106": {
        "nombre": "ROMPEVIENTOS EL BOLSON H.",
        "precio": 70900
    },
=======
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "313211140": {
        "nombre": "CAMPERA SOFTSHELL CURRUHUE H",
        "precio": 105800
    },
    "313211141": {
        "nombre": "CAMPERA EL CHOCON H.MICROPOLAR",
        "precio": 63300
    },
    "511106003": {
        "nombre": "CHOMBA PIQUE PANAMBI",
        "precio": 12190
    },
<<<<<<< HEAD
    "713106200": {
        "nombre": "CAMPERA NOGAL M",
        "precio": 167900
    },
    "711140004": {
        "nombre": "REMERA POLO BERMEJO JERSEY M/C",
        "precio": 1260
    },
    "712131106": {
        "nombre": "PANTALÓN QUILLEN M.DESMONTABLE",
        "precio": 5990
    },
    "713211145": {
        "nombre": "campera softshell aconcagua mujer",
        "precio": 227700
    },
    "711106010": {
        "nombre": "REMERA PEONIA TERMICA AVANZADA M M/L",
        "precio": 25300
    },
    "711152001": {
        "nombre": "CAMISA AURORA SECADO RAPIDO",
        "precio": 141700
    },
    "711161106": {
        "nombre": "CAMISA CARCARAÑA M. M/L 2BOLS.SUPPLEX",
        "precio": 3090
    },
    "711223140": {
        "nombre": "REMERA BASICA COCHICO M.M/C",
        "precio": 980
    },
    "711411141": {
        "nombre": "BUZO LACAR M.MICROPOLAR 1/2CIERRE",
        "precio": 53200
    },
=======
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "713111141": {
        "nombre": "CHALECO YALCA M.MICROPOLAR",
        "precio": 72500
    },
    "713211140": {
        "nombre": "CAMPERA SOFTSHELL CHOLILA M",
        "precio": 105800
    },
<<<<<<< HEAD
    "312118001": {
        "nombre": "PANTALÓN RECLUS SOFTSHELL",
        "precio": 110400
    },
    "311106010": {
        "nombre": "REMERA DEPORTIVA 2",
        "precio": 2190
    },
    "311106012": {
        "nombre": "ROMPEVIENTO HUAYRA",
        "precio": 33000
    },
    "311106013": {
        "nombre": "BUZO RUNNING 2",
        "precio": 4150
=======
    "313106012": {
        "nombre": "ROMPEVIENTO REFLECTIVO",
        "precio": 11730
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "312530001": {
        "nombre": "BERMUDA ALGARROBO H. PAPER",
        "precio": 3470
    },
    "713211141": {
        "nombre": "CAMPERA LIMAY M.MICROPOLAR",
        "precio": 63300
    },
<<<<<<< HEAD
=======
    "713211145": {
        "nombre": "campera softshell aconcagua mujer",
        "precio": 227700
    },
    "711106010": {
        "nombre": "REMERA PEONIA TERMICA AVANZADA M M/L",
        "precio": 25300
    },
    "711152001": {
        "nombre": "CAMISA AURORA SECADO RAPIDO",
        "precio": 141700
    },
    "711161106": {
        "nombre": "CAMISA CARCARAÑA M. M/L 2BOLS.SUPPLEX",
        "precio": 3090
    },
    "711223140": {
        "nombre": "REMERA BASICA COCHICO M.M/C",
        "precio": 980
    },
    "711411141": {
        "nombre": "BUZO LACAR M.MICROPOLAR 1/2CIERRE",
        "precio": 53200
    },
    "713106200": {
        "nombre": "CAMPERA NOGAL M",
        "precio": 167900
    },
    "711140004": {
        "nombre": "REMERA POLO BERMEJO JERSEY M/C",
        "precio": 1260
    },
    "712131106": {
        "nombre": "PANTALÓN QUILLEN M.DESMONTABLE",
        "precio": 5990
    },
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "713106007": {
        "nombre": "TAPADO LAS GRUTAS",
        "precio": 131100
    },
    "911411141": {
        "nombre": "BUZO CADILLAL N.MICROPOLAR 1/2CIERRE",
        "precio": 2370
    },
    "911140100": {
        "nombre": "REMERA DORADO NIÑO",
        "precio": 2800
    },
    "911141002": {
        "nombre": "BUZO MICROPOLAR CATALPA 1 CARA",
        "precio": 2200
    },
    "911105999": {
        "nombre": "REMERA TÉRMICA AVANZADA N.",
        "precio": 950
    },
<<<<<<< HEAD
    "U72134000": {
        "nombre": "MATERA TAQUARÁ",
        "precio": 96500
    },
    "U00106001": {
        "nombre": "PARAGUAS TROPIC",
        "precio": 23500
    },
    "U01173002": {
        "nombre": "SET DE ASADO ESTRIBO",
        "precio": 48500
    },
    "U45134012": {
        "nombre": "YERBERA OBERA",
        "precio": 23500
    },
    "U71545003": {
        "nombre": "MATE ORIGEN MINI  | DISEÑO PAMPERO",
        "precio": 32500
    },
    "U41122009": {
        "nombre": "GORRO LANIN",
        "precio": 19500
    },
    "U06173190": {
        "nombre": "BOTELLA ATUEL | DISEÑO PAMPERO",
        "precio": 41500
    },
    "313106012": {
        "nombre": "ROMPEVIENTO REFLECTIVO",
        "precio": 11730
    },
    "U72173002": {
        "nombre": "TERMO ACONCAGUA | ESCUDO NACIONAL",
        "precio": 76000
    },
    "U75545002": {
        "nombre": "MATE SAN ANDRES | DISEÑO PAMPERO",
        "precio": 29000
    },
    "U72106001": {
        "nombre": "MATERA ESTRIBO | ARGENTINA",
        "precio": 70500
    },
    "U75173191": {
        "nombre": "JARRO FIGO",
        "precio": 32500
    },
    "U41106000": {
        "nombre": "GORRO PESCADOR CARDENAL SECADO RAPIDO",
        "precio": 38500
    },
    "U11122004": {
        "nombre": "REMERA LINCOLN",
        "precio": 30500
    },
    "U41173000": {
        "nombre": "GORRO DAVIS",
        "precio": 19000
    },
    "U41173001": {
        "nombre": "GORRO TIGER",
        "precio": 21400
    },
    "U45173133": {
        "nombre": "MOCHILA UP",
        "precio": 24000
    },
    "U45173134": {
        "nombre": "MOCHILA DIGMA",
        "precio": 12100
    },
    "U45173135": {
        "nombre": "MOCHILA DUAL",
        "precio": 42000
    },
    "U45173136": {
        "nombre": "MOCHILA HESSE",
        "precio": 34900
    },
    "U45173137": {
        "nombre": "BOLSO KOFFER",
        "precio": 34500
    },
    "U45173138": {
        "nombre": "RIÑONERA VECTOR",
        "precio": 22700
    },
    "U45173139": {
        "nombre": "SET CHICAGO",
        "precio": 35700
    },
    "U45173140": {
        "nombre": "FUNDA MATERA TAHG",
        "precio": 29900
    },
    "U45173141": {
        "nombre": "MATE SAN ROQUE",
        "precio": 31600
    },
    "U45173142": {
        "nombre": "FUNDA YERBERA",
        "precio": 6700
    },
    "U45173143": {
        "nombre": "BOLSO DUOMO",
        "precio": 42400
    },
    "U45104201": {
        "nombre": "DELANTAL GRILL DENIM",
        "precio": 32200
    },
    "U45104202": {
        "nombre": "DELANTAL BUFALO",
        "precio": 12320
    },
    "U45173149": {
        "nombre": "BOLSO EASY TOTE",
        "precio": 15900
    },
    "U45173150": {
        "nombre": "BOLSO SMASH",
        "precio": 73600
    },
    "U45173151": {
        "nombre": "MOCHILA FLIGHT",
        "precio": 143900
    },
    "U45173152": {
        "nombre": "TOTE CATEDRAL",
        "precio": 50500
    },
    "U89134023": {
        "nombre": "SET DE ASADO ROTI",
        "precio": 39600
    },
    "U89134024": {
        "nombre": "SET DE ASADO  FUEGO",
        "precio": 69100
    },
    "U89134026": {
        "nombre": "AURICULARES DEMO",
        "precio": 54800
    },
    "U89134027": {
        "nombre": "AURICULARES GALIO",
        "precio": 45000
    },
    "U91173003": {
        "nombre": "RESCUE MULTITOOL",
        "precio": 28900
    },
    "U71545001": {
        "nombre": "MATE ORIGEN | PROVINCIAS",
        "precio": 35000
    },
    "U00106000": {
        "nombre": "PARAGUAS RAINY",
        "precio": 23500
    },
    "U06545000": {
        "nombre": "TERMO AVANZA | MAPA ARGENTINA",
        "precio": 38000
    },
    "U6173018": {
        "nombre": "JARRO TERMICO MAIPO",
        "precio": 22000
    },
    "U00161003": {
        "nombre": "PARLANTE POLIFONIC",
        "precio": 33200
    },
    "U01173508": {
        "nombre": "JARRO BREEZE",
        "precio": 9700
    },
    "U01173509": {
        "nombre": "BOTELLA PASADENA",
        "precio": 41300
    },
    "U01173511": {
        "nombre": "JARRO HORIZON",
        "precio": 48200
    },
    "U01173512": {
        "nombre": "TERMO PRACTICO",
        "precio": 44200
    },
    "U06173177": {
        "nombre": "JARRO BREAK",
        "precio": 13800
    },
    "U11138000": {
        "nombre": "CHOMBA CUTRALCÓ",
        "precio": 30500
    },
    "U71545000": {
        "nombre": "MATE ORIGEN MINI",
        "precio": 29000
    },
    "U89134025": {
        "nombre": "SET DE ASADO BRASA",
        "precio": 54700
    },
    "U00173509": {
        "nombre": "CUADERNO JOTTER",
        "precio": 9000
    },
    "U00173510": {
        "nombre": "LLAVERO DESTAPADOR WIDE",
        "precio": 5000
    },
    "U72106000": {
        "nombre": "MATERA ESTRIBO",
        "precio": 66500
    },
    "U72173000": {
        "nombre": "BOMBILLA CAVIAHUE",
        "precio": 35000
    },
    "U00173503": {
        "nombre": "AURICULARES SHIELD",
        "precio": 43500
    },
    "U00173505": {
        "nombre": "PARAGUAS PG006",
        "precio": 16100
    },
    "U00173506": {
        "nombre": "PELOTA ASIA",
        "precio": 12400
    },
    "U06173157": {
        "nombre": "SILLA PASTOR",
        "precio": 114500
    },
    "U00173991": {
        "nombre": "COOLER YUTE",
        "precio": 23900
    },
    "U00173992": {
        "nombre": "PELOTA TAHG",
        "precio": 19100
    },
    "U00173993": {
        "nombre": "BOTELLA JIM",
        "precio": 14500
    },
    "U00173994": {
        "nombre": "PARLANTE WIRELESS EARTH",
        "precio": 27100
    },
    "U00173995": {
        "nombre": "AURICULARES GALIO",
        "precio": 42500
    },
    "U00173996": {
        "nombre": "AURICULARES DEMO",
        "precio": 50000
    },
    "U00173997": {
        "nombre": "BOTELLA OLYMPIA",
        "precio": 33900
    },
    "U00173998": {
        "nombre": "CUADERNO GAZZETTE",
        "precio": 7800
    },
    "U00173999": {
        "nombre": "CUADERNO ONYX",
        "precio": 7100
    },
    "U01173000": {
        "nombre": "JARRO OSLO",
        "precio": 41300
    },
    "U01173001": {
        "nombre": "COOLER CERRILLO",
        "precio": 87500
    },
    "U01173504": {
        "nombre": "JARRO CAMPSTER",
        "precio": 10800
    },
    "U01173507": {
        "nombre": "COCTAIL SET BARMAN",
        "precio": 40300
    },
    "U01545000": {
        "nombre": "Botella Hydra GO 750 ML",
        "precio": 37800
    },
    "U01545001": {
        "nombre": "Botella Hydra GO 1000 ML",
        "precio": 37800
    },
    "U01545002": {
        "nombre": "Botella Hydra GO 1200 ML",
        "precio": 37800
    },
    "U01545003": {
        "nombre": "BOTELLA ION",
        "precio": 12500
    },
    "U01545004": {
        "nombre": "BOTELLA RACKET",
        "precio": 13200
    },
    "U01545005": {
        "nombre": "BOTELLA KAI",
        "precio": 22300
    },
=======
    "U00173503": {
        "nombre": "AURICULARES SHIELD",
        "precio": 43500
    },
    "U00173505": {
        "nombre": "PARAGUAS PG006",
        "precio": 16100
    },
    "U00173506": {
        "nombre": "PELOTA ASIA",
        "precio": 12400
    },
    "U00173991": {
        "nombre": "COOLER YUTE",
        "precio": 23900
    },
    "U00173992": {
        "nombre": "PELOTA TAHG",
        "precio": 19100
    },
    "U00173993": {
        "nombre": "BOTELLA JIM",
        "precio": 14500
    },
    "U00173994": {
        "nombre": "PARLANTE WIRELESS EARTH",
        "precio": 27100
    },
    "U00173995": {
        "nombre": "AURICULARES GALIO",
        "precio": 42500
    },
    "U00173996": {
        "nombre": "AURICULARES DEMO",
        "precio": 50000
    },
    "U00173997": {
        "nombre": "BOTELLA OLYMPIA",
        "precio": 33900
    },
    "U00173998": {
        "nombre": "CUADERNO GAZZETTE",
        "precio": 7800
    },
    "U00173999": {
        "nombre": "CUADERNO ONYX",
        "precio": 7100
    },
    "U01173000": {
        "nombre": "JARRO OSLO",
        "precio": 41300
    },
    "U01173001": {
        "nombre": "COOLER CERRILLO",
        "precio": 87500
    },
    "U01173504": {
        "nombre": "JARRO CAMPSTER",
        "precio": 10800
    },
    "U01173507": {
        "nombre": "COCTAIL SET BARMAN",
        "precio": 40300
    },
    "U01545000": {
        "nombre": "Botella Hydra GO 750 ML",
        "precio": 37800
    },
    "U01545001": {
        "nombre": "Botella Hydra GO 1000 ML",
        "precio": 37800
    },
    "U01545002": {
        "nombre": "Botella Hydra GO 1200 ML",
        "precio": 37800
    },
    "U01545003": {
        "nombre": "BOTELLA ION",
        "precio": 12500
    },
    "U01545004": {
        "nombre": "BOTELLA RACKET",
        "precio": 13200
    },
    "U01545005": {
        "nombre": "BOTELLA KAI",
        "precio": 22300
    },
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "U01545006": {
        "nombre": "BOTELLA URANUS",
        "precio": 16000
    },
    "U01545007": {
        "nombre": "BOTELLA KUN",
        "precio": 30000
    },
<<<<<<< HEAD
    "U72173001": {
        "nombre": "TERMO ACONCAGUA",
        "precio": 76000
=======
    "312106022": {
        "nombre": "PANTALÓN INACAHAUSI RIPSTOP",
        "precio": 89700
    },
    "312128002": {
        "nombre": "TRAJE DE BAÑO DUNA H. CINTURA",
        "precio": 890
    },
    "312131106": {
        "nombre": "PANT.QUEÑI H.SUPPLEX DESMONT.",
        "precio": 1420
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "U01545008": {
        "nombre": "BOTELLA FLUMEN",
        "precio": 35400
    },
    "U01545009": {
        "nombre": "BOTELLA ZEN",
        "precio": 32400
    },
    "U01545010": {
        "nombre": "BOTELLA DAIRY",
        "precio": 36700
    },
    "U06173002": {
        "nombre": "Jarro Daten",
        "precio": 37000
    },
    "U06173003": {
        "nombre": "JARRO EXPRESS CUP BLANCO CINTA AMARILLA",
        "precio": 2600
    },
    "U06173004": {
        "nombre": "BOTELLA RING",
        "precio": 11300
    },
    "U06173005": {
        "nombre": "BOTELLA GRID",
        "precio": 3600
    },
    "U06173006": {
        "nombre": "Jarro Mocca Blanco",
        "precio": 3000
    },
    "U06173007": {
        "nombre": "BOTELLA LIN",
        "precio": 7400
    },
    "U06173008": {
        "nombre": "Botella Circuit Plateada",
        "precio": 11500
    },
    "U06173009": {
        "nombre": "SPORT BOTTLE STREET",
        "precio": 8700
    },
    "U06173015": {
        "nombre": "JARRO PUELO",
        "precio": 17500
    },
    "U06173047": {
        "nombre": "BOTELLA ALU",
        "precio": 12200
    },
    "U06173048": {
        "nombre": "BOTELLA ALUMINIUM",
        "precio": 3400
    },
    "U06173049": {
        "nombre": "BOTELLA OCEAN",
        "precio": 10500
    },
    "U06173050": {
        "nombre": "BOTELLA VITA",
        "precio": 7800
    },
    "U06173051": {
        "nombre": "MATERA LUNCHERA SUGAR",
        "precio": 43100
    },
    "U06173053": {
        "nombre": "COOLER FROZEN",
        "precio": 33000
    },
    "U06173054": {
        "nombre": "MOCHILA CIMA",
        "precio": 18000
    },
    "U06173055": {
        "nombre": "BOTELLA ATUEL DOBLE PARED ACERO INOX",
        "precio": 40500
    },
    "U06173056": {
        "nombre": "SET CUCHILLOS P/QUESO CON TABLA",
        "precio": 17280
    },
    "U06173057": {
        "nombre": "TERMO ATLAS 850ML",
        "precio": 89500
    },
    "U06173058": {
        "nombre": "BOTELLA TERMICA WAISSER",
        "precio": 44100
    },
<<<<<<< HEAD
    "U06173052": {
        "nombre": "MATERA LUNCHERA  TAHG",
        "precio": 29900
    },
=======
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "U06173059": {
        "nombre": "JARRO ROAD",
        "precio": 17700
    },
    "U06173060": {
        "nombre": "JARRO TERMICO BRANCH",
        "precio": 39300
    },
<<<<<<< HEAD
=======
    "U06173052": {
        "nombre": "MATERA LUNCHERA  TAHG",
        "precio": 29900
    },
    "U06173061": {
        "nombre": "RIÑONERA FITZ",
        "precio": 30300
    },
    "U06173062": {
        "nombre": "MOCHILA WALKING L",
        "precio": 12600
    },
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "U06173063": {
        "nombre": "MOCHILA OMEGA",
        "precio": 75400
    },
    "U06173064": {
        "nombre": "MOCHILA ONE GD",
        "precio": 47000
    },
    "U06173065": {
        "nombre": "MOCHILA PIODA",
        "precio": 32200
    },
<<<<<<< HEAD
    "U06173061": {
        "nombre": "RIÑONERA FITZ",
        "precio": 30300
    },
    "U06173062": {
        "nombre": "MOCHILA WALKING L",
        "precio": 12600
    },
    "U06173066": {
        "nombre": "MAERA CITY",
        "precio": 57900
    },
=======
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "U06173072": {
        "nombre": "SILLA PLUS CAMPING",
        "precio": 79000
    },
    "U06173073": {
        "nombre": "SET MANICURE",
        "precio": 18500
    },
    "U06173074": {
        "nombre": "PORTA PASAPORTE PH",
        "precio": 42800
    },
    "U06173075": {
        "nombre": "DELANTAL FALDON",
        "precio": 10700
    },
    "U06173076": {
        "nombre": "DELANTAL PECHERA",
        "precio": 12000
    },
    "U06173077": {
        "nombre": "MOCHILA ESQUEL",
        "precio": 69500
    },
    "U06173078": {
        "nombre": "MOCHILA TRAFUL",
        "precio": 68500
    },
    "U06173079": {
        "nombre": "SILLA REPOSERA S/PATAS PALMAR",
        "precio": 40000
    },
    "U06173080": {
        "nombre": "BOLSO ESTANCO MERLO",
        "precio": 79500
    },
    "U06173081": {
        "nombre": "NECESER ESTANCO PUNA",
        "precio": 20500
    },
    "U06173082": {
        "nombre": "TOTE ESTANCO POMA",
        "precio": 85500
    },
    "U06173083": {
        "nombre": "MOCHILA ROSARIO",
        "precio": 49000
    },
    "U06173084": {
        "nombre": "MOCHILA BRAGADO",
        "precio": 51000
    },
    "U06173085": {
        "nombre": "MOCHILA TORDILLO",
        "precio": 119200
    },
    "U06173086": {
        "nombre": "MOCHILA ARRECIFE",
        "precio": 45000
    },
    "U06173087": {
        "nombre": "COOLER CLIFTON",
        "precio": 26300
    },
<<<<<<< HEAD
    "U06173088": {
        "nombre": "COOLER ANTARTIDA",
        "precio": 38400
    },
    "U06173091": {
        "nombre": "TERMO IVY 1.2 LTS",
        "precio": 73000
    },
    "682116000": {
        "nombre": "BOLSA SUPER NOVA",
        "precio": 7050
    },
    "682144000": {
        "nombre": "BOLSO CHAMPS",
        "precio": 58900
    },
    "682144001": {
        "nombre": "MOCHILA THELMA",
        "precio": 40600
    },
    "511106300": {
        "nombre": "CAMPERA MONTANA MUJER",
        "precio": 131000
    },
    "482173004": {
        "nombre": "TROLLEY GUESS LINE",
        "precio": 65000
    },
    "482173005": {
        "nombre": "BOLSO DENVER",
        "precio": 79900
    },
    "482173006": {
        "nombre": "MOCHILA LISA",
        "precio": 13800
    },
    "482173007": {
        "nombre": "BOLSO RUGBY",
        "precio": 51830
    },
    "480173000": {
        "nombre": "BILLETRA GAIA",
        "precio": 15800
=======
    "487161000": {
        "nombre": "TROLLEY ANDES PAMPERO",
        "precio": 24400
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "445545003": {
        "nombre": "PARAGUAS TANTI",
        "precio": 2190
    },
<<<<<<< HEAD
    "445545004": {
        "nombre": "PARAGUAS AMARILLO",
        "precio": 6540
=======
    "443173015": {
        "nombre": "BOLSO REMANSO",
        "precio": 74000
    },
    "682116000": {
        "nombre": "BOLSA SUPER NOVA",
        "precio": 7050
    },
    "682144000": {
        "nombre": "BOLSO CHAMPS",
        "precio": 58900
    },
    "682144001": {
        "nombre": "MOCHILA THELMA",
        "precio": 40600
    },
    "511106300": {
        "nombre": "CAMPERA MONTANA MUJER",
        "precio": 131000
    },
    "480173000": {
        "nombre": "BILLETRA GAIA",
        "precio": 15800
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "441173002": {
        "nombre": "GORRO RUFINO",
        "precio": 21400
    },
    "441173003": {
        "nombre": "GORRO SANTA FE",
        "precio": 23500
    },
    "441173004": {
        "nombre": "SOMBRERO TIGRE (EX QUEQUEN)",
        "precio": 29700
    },
    "441173005": {
        "nombre": "SOMBRERO SERRANO (EX PAMPA)",
        "precio": 12260
    },
    "445173001": {
        "nombre": "PARAGUAS MANGO DE MADERA",
        "precio": 840
    },
    "445173006": {
        "nombre": "MOCHILA LANIN",
        "precio": 54860
    },
    "445173008": {
        "nombre": "LINTERNA AURA",
        "precio": 18060
    },
    "445173009": {
        "nombre": "LINTERNA MIRAMAR",
        "precio": 1830
    },
    "445173010": {
        "nombre": "ANOTADOR BIOY",
        "precio": 2920
    },
    "445173011": {
        "nombre": "SILLA PLEGABLE",
        "precio": 141500
    },
    "445173013": {
        "nombre": "COOLER FIESTA OUTDOOR (EX GLACIAR)",
        "precio": 132500
    },
    "445173014": {
        "nombre": "MOCHILA PARANA",
        "precio": 44380
    },
<<<<<<< HEAD
=======
    "445545003": {
        "nombre": "PARAGUAS TANTI",
        "precio": 2190
    },
    "445545004": {
        "nombre": "PARAGUAS AMARILLO",
        "precio": 6540
    },
    "482173000": {
        "nombre": "MOCHILA ALFA",
        "precio": 16670
    },
    "482173001": {
        "nombre": "MOCHILA LIVE",
        "precio": 11890
    },
    "482173002": {
        "nombre": "Mochila Duomo Haka",
        "precio": 31300
    },
    "482173004": {
        "nombre": "TROLLEY GUESS LINE",
        "precio": 65000
    },
    "482173005": {
        "nombre": "BOLSO DENVER",
        "precio": 79900
    },
    "482173006": {
        "nombre": "MOCHILA LISA",
        "precio": 13800
    },
    "482173007": {
        "nombre": "BOLSO RUGBY",
        "precio": 51830
    },
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "413108001": {
        "nombre": "CAMPERA MICROPOLAR H. DIFAPRO",
        "precio": 44890
    },
    "345173000": {
        "nombre": "JARRO TERMICO ALERCE",
        "precio": 17500
    },
    "382105200": {
        "nombre": "TOTE RAMADA",
        "precio": 123100
    },
    "382105201": {
        "nombre": "MOCHILA RAFAELA",
        "precio": 51890
    },
    "382105202": {
        "nombre": "MOCHILA BALCARCE",
        "precio": 40360
    },
    "311124000": {
        "nombre": "CAMPERA ROMPEVIENTO",
        "precio": 105500
    },
    "U06173067": {
        "nombre": "MATERA SOFIA",
        "precio": 43400
    },
    "U06173068": {
        "nombre": "MOCHILA MATERA LOURDES",
        "precio": 62200
    },
    "U06173069": {
        "nombre": "BOLSO PLAYERO EASY TOTE",
        "precio": 18900
    },
    "U06173070": {
        "nombre": "SET DE VINO",
        "precio": 19200
    },
    "U06173071": {
        "nombre": "SILLA COOLER FUSION",
        "precio": 84600
    },
    "487161000": {
        "nombre": "TROLLEY ANDES PAMPERO",
        "precio": 24400
    },
    "443173000": {
        "nombre": "BOLSO TERMICO AURELIANA (EX MERCEDES)",
        "precio": 24320
    },
    "443173015": {
        "nombre": "BOLSO REMANSO",
        "precio": 74000
    },
    "482173000": {
        "nombre": "MOCHILA ALFA",
        "precio": 16670
    },
    "482173001": {
        "nombre": "MOCHILA LIVE",
        "precio": 11890
    },
    "482173002": {
        "nombre": "Mochila Duomo Haka",
        "precio": 31300
    },
    "482173003": {
        "nombre": "Mochila New Step",
        "precio": 35900
    },
    "311128000": {
        "nombre": "CAMPERA ROMPEVIENTO FONTANA H.",
        "precio": 58900
    },
    "282105000": {
        "nombre": "MATERA FATIMA",
        "precio": 66800
    },
    "282105001": {
        "nombre": "Matera Ana",
        "precio": 39800
    },
    "282105002": {
        "nombre": "MATERA ARCE PU SIMIL CUERO",
        "precio": 58000
    },
    "282105003": {
        "nombre": "MATERA ROBLE PU SIMIL CARPINCHO",
        "precio": 50000
<<<<<<< HEAD
=======
    },
    "311124000": {
        "nombre": "CAMPERA ROMPEVIENTO",
        "precio": 105500
    },
    "U06173066": {
        "nombre": "MAERA CITY",
        "precio": 57900
    },
    "U06173067": {
        "nombre": "MATERA SOFIA",
        "precio": 43400
    },
    "U06173069": {
        "nombre": "BOLSO PLAYERO EASY TOTE",
        "precio": 18900
    },
    "U06173070": {
        "nombre": "SET DE VINO",
        "precio": 19200
    },
    "U06173071": {
        "nombre": "SILLA COOLER FUSION",
        "precio": 84600
    },
    "311128000": {
        "nombre": "CAMPERA ROMPEVIENTO FONTANA H.",
        "precio": 58900
    },
    "U06173068": {
        "nombre": "MOCHILA MATERA LOURDES",
        "precio": 62200
    },
    "482173003": {
        "nombre": "Mochila New Step",
        "precio": 35900
    },
    "311108001": {
        "nombre": "CHALECO DEL PLATA POLAR H",
        "precio": 58000
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "311108002": {
        "nombre": "CAMPERA VIEDMA",
        "precio": 83500
<<<<<<< HEAD
    },
    "311108001": {
        "nombre": "CHALECO DEL PLATA POLAR H",
        "precio": 58000
=======
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "271545000": {
        "nombre": "TERMO IGUAZU",
        "precio": 68500
    },
    "271545001": {
        "nombre": "JARRO CHALTEN",
        "precio": 14500
    },
    "271545002": {
        "nombre": "TERMO ORIGEN",
        "precio": 99000
    },
    "271545003": {
        "nombre": "MATE C/ BOMBILLA ORIGEN",
        "precio": 35000
    },
    "271545004": {
        "nombre": "Termo Ivy",
        "precio": 67000
<<<<<<< HEAD
=======
    },
    "U72134000": {
        "nombre": "MATERA TAQUARÁ",
        "precio": 96500
    },
    "U00106001": {
        "nombre": "PARAGUAS TROPIC",
        "precio": 23500
    },
    "U01173002": {
        "nombre": "SET DE ASADO ESTRIBO",
        "precio": 48500
    },
    "U45134012": {
        "nombre": "YERBERA OBERA",
        "precio": 23500
    },
    "U06173088": {
        "nombre": "COOLER ANTARTIDA",
        "precio": 38400
    },
    "U06173091": {
        "nombre": "TERMO IVY 1.2 LTS",
        "precio": 73000
    },
    "U06173157": {
        "nombre": "SILLA PASTOR",
        "precio": 114500
    },
    "U41106000": {
        "nombre": "GORRO PESCADOR CARDENAL SECADO RAPIDO",
        "precio": 38500
    },
    "U45104201": {
        "nombre": "DELANTAL GRILL DENIM",
        "precio": 32200
    },
    "U45104202": {
        "nombre": "DELANTAL BUFALO",
        "precio": 12320
    },
    "U45173133": {
        "nombre": "MOCHILA UP",
        "precio": 24000
    },
    "U45173134": {
        "nombre": "MOCHILA DIGMA",
        "precio": 12100
    },
    "U45173135": {
        "nombre": "MOCHILA DUAL",
        "precio": 42000
    },
    "U45173136": {
        "nombre": "MOCHILA HESSE",
        "precio": 34900
    },
    "U45173137": {
        "nombre": "BOLSO KOFFER",
        "precio": 34500
    },
    "U45173138": {
        "nombre": "RIÑONERA VECTOR",
        "precio": 22700
    },
    "U45173139": {
        "nombre": "SET CHICAGO",
        "precio": 35700
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "111106300": {
        "nombre": "CAMPERA MONTANA",
        "precio": 131000
    },
    "111138006": {
        "nombre": "CHOMBA TILCARA  PIQUE M/C",
        "precio": 36700
    },
    "111118100": {
        "nombre": "BUZO GOYA",
        "precio": 15500
    },
    "111118101": {
        "nombre": "BUZO TAFI",
        "precio": 36500
    },
    "111514010": {
        "nombre": "REMERA TOAY M/C",
        "precio": 17000
    },
    "111138002": {
        "nombre": "CHOMBA M/C MICROPIQUE HOMBRE",
        "precio": 5490
    },
    "U45173140": {
        "nombre": "FUNDA MATERA TAHG",
        "precio": 29900
    },
    "U45173141": {
        "nombre": "MATE SAN ROQUE",
        "precio": 31600
    },
    "U45173150": {
        "nombre": "BOLSO SMASH",
        "precio": 73600
    },
    "U45173151": {
        "nombre": "MOCHILA FLIGHT",
        "precio": 143900
    },
    "U45173152": {
        "nombre": "TOTE CATEDRAL",
        "precio": 50500
    },
    "U11122004": {
        "nombre": "REMERA LINCOLN",
        "precio": 30500
    },
    "U41173000": {
        "nombre": "GORRO DAVIS",
        "precio": 19000
    },
    "U41173001": {
        "nombre": "GORRO TIGER",
        "precio": 21400
    },
    "U71545001": {
        "nombre": "MATE ORIGEN | PROVINCIAS",
        "precio": 35000
    },
    "U00106000": {
        "nombre": "PARAGUAS RAINY",
        "precio": 23500
    },
    "U06545000": {
        "nombre": "TERMO AVANZA | MAPA ARGENTINA",
        "precio": 38000
    },
    "U6173018": {
        "nombre": "JARRO TERMICO MAIPO",
        "precio": 22000
    },
    "U00161003": {
        "nombre": "PARLANTE POLIFONIC",
        "precio": 33200
    },
    "U01173508": {
        "nombre": "JARRO BREEZE",
        "precio": 9700
    },
    "U01173509": {
        "nombre": "BOTELLA PASADENA",
        "precio": 41300
    },
    "U01173511": {
        "nombre": "JARRO HORIZON",
        "precio": 48200
    },
    "U01173512": {
        "nombre": "TERMO PRACTICO",
        "precio": 44200
    },
    "U06173177": {
        "nombre": "JARRO BREAK",
        "precio": 13800
    },
    "U11138000": {
        "nombre": "CHOMBA CUTRALCÓ",
        "precio": 30500
    },
    "U71545000": {
        "nombre": "MATE ORIGEN MINI",
        "precio": 29000
    },
    "U45173142": {
        "nombre": "FUNDA YERBERA",
        "precio": 6700
    },
    "U45173143": {
        "nombre": "BOLSO DUOMO",
        "precio": 42400
    },
    "U45173149": {
        "nombre": "BOLSO EASY TOTE",
        "precio": 15900
    },
    "U00173509": {
        "nombre": "CUADERNO JOTTER",
        "precio": 9000
    },
    "U00173510": {
        "nombre": "LLAVERO DESTAPADOR WIDE",
        "precio": 5000
    },
    "U72106000": {
        "nombre": "MATERA ESTRIBO",
        "precio": 66500
    },
    "U72173000": {
        "nombre": "BOMBILLA CAVIAHUE",
        "precio": 35000
    },
    "U72173001": {
        "nombre": "TERMO ACONCAGUA",
        "precio": 76000
    },
    "U89134023": {
        "nombre": "SET DE ASADO ROTI",
        "precio": 39600
    },
    "U89134024": {
        "nombre": "SET DE ASADO  FUEGO",
        "precio": 69100
    },
    "U89134026": {
        "nombre": "AURICULARES DEMO",
        "precio": 54800
    },
    "U89134027": {
        "nombre": "AURICULARES GALIO",
        "precio": 45000
    },
    "U91173003": {
        "nombre": "RESCUE MULTITOOL",
        "precio": 28900
    },
    "U71545003": {
        "nombre": "MATE ORIGEN MINI  | DISEÑO PAMPERO",
        "precio": 32500
    },
    "U41122009": {
        "nombre": "GORRO LANIN",
        "precio": 19500
    },
    "U06173190": {
        "nombre": "BOTELLA ATUEL | DISEÑO PAMPERO",
        "precio": 41500
    },
    "U89134025": {
        "nombre": "SET DE ASADO BRASA",
        "precio": 54700
    },
    "U75545002": {
        "nombre": "MATE SAN ANDRES | DISEÑO PAMPERO",
        "precio": 29000
    },
    "U72106001": {
        "nombre": "MATERA ESTRIBO | ARGENTINA",
        "precio": 70500
    },
    "U75173191": {
        "nombre": "JARRO FIGO",
        "precio": 32500
    },
    "21228001T": {
        "nombre": "BOMBACHA LISA HOMBRE",
        "precio": 1300
    },
    "136121501": {
        "nombre": "TRAJE DE LLUVIA (CON PANTALÓN) IMPORTADO",
        "precio": 53000
    },
    "U72173002": {
        "nombre": "TERMO ACONCAGUA | ESCUDO NACIONAL",
        "precio": 76000
    },
    "111121002": {
        "nombre": "CAPA DE LLUVIA STORM",
        "precio": 45000
    },
    "111121005": {
        "nombre": "TRAJE DE LLUVIA ROYAL",
        "precio": 57000
    },
    "111121008": {
        "nombre": "PONCHO RESERO ROYAL",
        "precio": 83000
    },
    "111121011": {
        "nombre": "TRAJE LLUVIA PREMIUM MOTOSTYLE",
        "precio": 140000
<<<<<<< HEAD
    },
    "111121010": {
        "nombre": "PONCHO LLUVIA LIVIANO PAMPERO",
        "precio": 20000
    },
    "U12122000": {
        "nombre": "PANTALÓN CARGO PAMPEANO RECTO",
        "precio": 88000
    },
    "U12122001": {
        "nombre": "PANTALÓN CARGO PAMPEANO CON PUÑO",
        "precio": 86000
    },
    "411138029": {
        "nombre": "POLO RIO DE LA PLATA",
        "precio": 60500
    },
    "411140224": {
        "nombre": "REMERA RIO DE LA PLATA",
        "precio": 34500
    },
    "813106090": {
        "nombre": "SACO RIO MANSO",
        "precio": 96500
    },
    "413505000": {
        "nombre": "BUZO OCAMPO CON CAPUCHA",
        "precio": 77000
    },
    "811106299": {
        "nombre": "BUZO PAMPA GRANDE",
        "precio": 135000
    },
    "811106300": {
        "nombre": "CHALECO HUETEL",
        "precio": 115000
    },
    "813501022": {
        "nombre": "SACO FUTALEUFU",
        "precio": 114000
    },
    "811106301": {
        "nombre": "CAMPERA LAS LEÑAS",
        "precio": 99000
    },
    "811122320": {
        "nombre": "REMERA TIJERETA",
        "precio": 34500
    },
    "811122321": {
        "nombre": "REMERA LA BANDANA",
        "precio": 45000
    },
    "811122322": {
        "nombre": "POLO RIO FRIAS",
        "precio": 45000
    },
    "811147025": {
        "nombre": "REMERA LA SISTINA",
        "precio": 50500
    },
    "811168029": {
        "nombre": "REMERON EL OMBU",
        "precio": 41000
    },
    "811521010": {
        "nombre": "REMERA LA CANDELARIA",
        "precio": 50500
    },
    "811521011": {
        "nombre": "REMERA LA RAQUEL",
        "precio": 43500
    },
    "411122246": {
        "nombre": "REMERA PROVINCIAS",
        "precio": 32000
    },
    "411122247": {
        "nombre": "POLO VALLE CALCHAQUIES",
        "precio": 53500
    },
    "411108016": {
        "nombre": "CAMPERA HUMAHUACA",
        "precio": 114000
    },
    "411122245": {
        "nombre": "REMERA MONTAÑAS",
        "precio": 32000
    },
    "411138030": {
        "nombre": "REMERA RETAMO",
        "precio": 43500
    },
    "411507000": {
        "nombre": "REMERA VALLE DE LA LUNA",
        "precio": 57000
    },
    "411106118": {
        "nombre": "REMERA LAGUNA VERDE",
        "precio": 51500
    },
    "411138031": {
        "nombre": "REMERA SPEGAZZINI",
        "precio": 41500
    },
    "411138032": {
        "nombre": "POLO PIEDRA DEL AGUILA",
        "precio": 60500
    },
    "411138033": {
        "nombre": "POLO CERRO BONETE",
        "precio": 55000
    },
    "411138034": {
        "nombre": "POLO ISLA VICTORIA",
        "precio": 60500
    },
    "411139009": {
        "nombre": "BUZO FAMAILLA C/CAPUCHA",
        "precio": 89000
    },
    "411139010": {
        "nombre": "CAMPERA LAS CUEVAS",
        "precio": 103500
    },
    "411140225": {
        "nombre": "REMERA RIO AZUL",
        "precio": 36000
    },
    "411140226": {
        "nombre": "REMERA LAGO ESCONDIDO",
        "precio": 38000
    },
    "411140228": {
        "nombre": "REMERA TORRECILLAS",
        "precio": 41500
    },
    "411140229": {
        "nombre": "REMERA ESCUDO",
        "precio": 41500
    },
    "411140227": {
        "nombre": "REMERA UPSALA",
        "precio": 37000
    },
    "411140230": {
        "nombre": "REMERA MAPA",
        "precio": 41500
    },
    "411140231": {
        "nombre": "REMERA TRES ESTRELLAS",
        "precio": 38000
    },
    "411140232": {
        "nombre": "REMERA LAURELES",
        "precio": 38000
    },
    "411140233": {
        "nombre": "POLO CERRO BAGUALES",
        "precio": 47000
    },
    "411168107": {
        "nombre": "REMERA RIO TURBIO",
        "precio": 49500
    },
    "412139009": {
        "nombre": "PANTALON MALVINAS CON PUÑO",
        "precio": 82500
    },
    "412139010": {
        "nombre": "PANTALON MALVINAS RECTO",
        "precio": 82500
    },
    "811122338": {
        "nombre": "REMERA JAZMIN BLANCO",
        "precio": 40500
    },
    "811122339": {
        "nombre": "REMERA MALVA DEL BOSQUE",
        "precio": 72000
    },
    "811122340": {
        "nombre": "MUSCULOSA MIRASOLITO",
        "precio": 79000
    },
    "811122341": {
        "nombre": "REMERA VERBENA MORADA",
        "precio": 53500
    },
    "811122342": {
        "nombre": "REMERA GARZA AZUL",
        "precio": 34500
    },
    "811122343": {
        "nombre": "REMERA ESTAMPADA CEIBO",
        "precio": 39000
    },
    "811122344": {
        "nombre": "REMERA ESTAMPADA MARIPOSA",
        "precio": 39000
    },
    "811122345": {
        "nombre": "REMERA LAURELES MUJER",
        "precio": 38000
    },
    "811138002": {
        "nombre": "VESTIDO DAMA DE NOCHE",
        "precio": 67500
    },
    "811139127": {
        "nombre": "CAMPERA VALLE DE LA LUNA",
        "precio": 101000
    },
    "811147026": {
        "nombre": "REMERA CLAVEL DEL AIRE",
        "precio": 43000
    },
    "811147027": {
        "nombre": "REMERA ROSA MOSQUETA",
        "precio": 48500
    },
    "811147028": {
        "nombre": "MUSCULOSA MARTINETA",
        "precio": 38000
    },
    "811168030": {
        "nombre": "VESTIDO SIERRAS DE FAMATINA",
        "precio": 70000
    },
    "811517002": {
        "nombre": "REMERA AZAFRAN",
        "precio": 45500
    },
    "811517003": {
        "nombre": "MUSCULOSA ORQUIDEA",
        "precio": 43000
    },
    "811545009": {
        "nombre": "REMERA BANDURRIA",
        "precio": 42500
    },
    "811545010": {
        "nombre": "POLO FLOR DE NACAR",
        "precio": 57000
    },
    "811545011": {
        "nombre": "VESTIDO SIERRAS DE AMBATO",
        "precio": 79500
    },
    "812139018": {
        "nombre": "PANTALON LOS BERROS",
        "precio": 75500
=======
    },
    "111121010": {
        "nombre": "PONCHO LLUVIA LIVIANO PAMPERO",
        "precio": 20000
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "111122050": {
        "nombre": "REMERA BASICA ESCOTE REDONDO CORPORATIVA",
        "precio": 24000
    },
    "111122051": {
        "nombre": "POLO PIQUÉ CORPORATIVA M/C",
        "precio": 35500
    },
    "411106103": {
        "nombre": "CHALECO LAGO MELIQUINA",
        "precio": 75000
    },
<<<<<<< HEAD
    "411106116": {
        "nombre": "BUZO CALAFATE",
        "precio": 143000
    },
=======
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "411108011": {
        "nombre": "CAMPERA LAGO TROMEN",
        "precio": 67700
    },
    "411108012": {
        "nombre": "CHALECO FUTALAUFQUEN",
        "precio": 64600
    },
    "411108013": {
        "nombre": "BUZO LENGA",
        "precio": 54500
    },
    "411108014": {
        "nombre": "CAMPERA CIPRES",
        "precio": 78000
    },
    "411108015": {
        "nombre": "CAMPERA CAIBO",
        "precio": 79990
    },
<<<<<<< HEAD
    "411108006": {
        "nombre": "BUZO MEDIO CIERRE CUELLO TEJIDO",
        "precio": 1060
    },
    "411108008": {
        "nombre": "BUZO PAMPERO POLAR",
        "precio": 46600
    },
    "411122001": {
        "nombre": "POLO RAYADA CHARCAO",
        "precio": 825
    },
=======
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "411118004": {
        "nombre": "CAMPERA CON CAPUCHA EL DIQUECITO",
        "precio": 1800
    },
    "411118005": {
        "nombre": "BUZO OCAMPO",
        "precio": 68000
    },
    "411118006": {
        "nombre": "CAMPERA BRANCA",
        "precio": 68700
    },
    "411118007": {
        "nombre": "CAMPERA MUÑOZ",
        "precio": 89000
    },
    "411118009": {
        "nombre": "CHALECO SELVA",
        "precio": 8760
    },
    "411118010": {
        "nombre": "BUZO VENCEJOS",
        "precio": 80000
    },
    "411118011": {
        "nombre": "CAMPERA BURGO",
        "precio": 108000
    },
<<<<<<< HEAD
    "411118012": {
        "nombre": "CAMPERA HALCONES",
        "precio": 9960
    },
    "411118013": {
        "nombre": "CAMPERA JILGUERO",
        "precio": 66300
=======
    "411122089": {
        "nombre": "POLO MC CUELLO ROMBOS",
        "precio": 14000
    },
    "411122090": {
        "nombre": "POLO TITINA RAYADA CUELLO TEJIDO",
        "precio": 4760
    },
    "411122091": {
        "nombre": "POLO CONCEPCION -RAYADA CUELLO MIL RAYAS",
        "precio": 4760
    },
    "411122092": {
        "nombre": "REMERA BOREAL MANGA CORTA CON RECORTE",
        "precio": 2620
    },
    "411122093": {
        "nombre": "REMERA YATASTO - JERSEY RAYADO",
        "precio": 11900
    },
    "411122094": {
        "nombre": "REMERA RIVADAVIAV22",
        "precio": 11900
    },
    "411122096": {
        "nombre": "POLO SABIN CUELLO CONTRATONO",
        "precio": 9480
    },
    "411122097": {
        "nombre": "POLO ICHIGUALASTOV22",
        "precio": 5500
    },
    "411122098": {
        "nombre": "POLO PLUMERILLO RAYADO FINO",
        "precio": 17520
    },
    "411122099": {
        "nombre": "POLO ALMAFUERTE RAYADO ANCHO",
        "precio": 8160
    },
    "411122100": {
        "nombre": "REMERA HERNANDOV22",
        "precio": 6500
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "411122060": {
        "nombre": "REMERA PIGUE CON CARTERA Y BOTONES",
        "precio": 29900
    },
    "411122061": {
        "nombre": "POLO SAAVEDRA CON PUÑOS Y CUELLO TEJIDO",
        "precio": 13680
    },
    "411122062": {
        "nombre": "POLO LOBERIA CON BOLSILLO",
        "precio": 2530
    },
    "411122063": {
        "nombre": "REMERA RIVADAVIA",
        "precio": 2330
    },
    "411122064": {
        "nombre": "POLO LUGONES PIQUÉ CON VIVOS",
        "precio": 3480
    },
    "411122065": {
        "nombre": "POLO QUINTANA JERSEY COMBINADA",
        "precio": 13680
    },
    "411122066": {
        "nombre": "REMERA ESTAMPA 1",
        "precio": 2380
    },
    "411122067": {
        "nombre": "REMERA ESTAMPA 2",
        "precio": 2380
    },
    "411122068": {
        "nombre": "REMERA ESTAMPA 3",
        "precio": 2380
    },
    "411122031": {
        "nombre": "REMERA BASICA ESC REDONDO ML",
        "precio": 33500
    },
<<<<<<< HEAD
=======
    "411108006": {
        "nombre": "BUZO MEDIO CIERRE CUELLO TEJIDO",
        "precio": 1060
    },
    "411108008": {
        "nombre": "BUZO PAMPERO POLAR",
        "precio": 46600
    },
    "411122085": {
        "nombre": "REMERA MANGA LARGA CON RECORTE",
        "precio": 2840
    },
    "411122086": {
        "nombre": "POLO CACERES MC CUELLO C/3 RAYAS",
        "precio": 17520
    },
    "411122087": {
        "nombre": "POLO MC CUELLO RAYAS CRUZADAS",
        "precio": 5990
    },
    "411122088": {
        "nombre": "POLO LUGONES MANGA LARGA",
        "precio": 18900
    },
    "411118012": {
        "nombre": "CAMPERA HALCONES",
        "precio": 9960
    },
    "411118013": {
        "nombre": "CAMPERA JILGUERO",
        "precio": 66300
    },
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "411122032": {
        "nombre": "REMERA BASICA M.C. EL MORO",
        "precio": 640
    },
    "411122033": {
        "nombre": "REMERA M.C. CON RECORTES EST. EL NARANJO",
        "precio": 1990
    },
    "411122036": {
        "nombre": "REMERA M.L COMBINADA EL RODEO",
        "precio": 4880
    },
    "411122038": {
        "nombre": "POLO ESTAMPA RAYAS EL SOMBRERITO",
        "precio": 1300
    },
    "411122040": {
        "nombre": "REMERA RAYADA PICÚN LEUFÚ",
        "precio": 1800
    },
    "411122041": {
        "nombre": "REMERA TOTORAL",
        "precio": 1800
    },
    "411122042": {
        "nombre": "REMERA YATASTO",
        "precio": 4590
    },
    "411122043": {
        "nombre": "REMERA POMPEYA",
        "precio": 1800
    },
    "411122044": {
        "nombre": "REMERA QUEBRACHAL",
        "precio": 1800
    },
    "411122045": {
        "nombre": "REMERA TACOPAMPA",
        "precio": 1800
    },
    "411122046": {
        "nombre": "REMERA CHACHARRAMENDI",
        "precio": 1800
    },
    "411122047": {
        "nombre": "REMERA CUYUPAN",
        "precio": 1800
    },
    "411122048": {
        "nombre": "POLO BERMEJO",
        "precio": 1800
    },
    "411122050": {
        "nombre": "POLO ICHIGUALASTO",
        "precio": 2580
    },
    "411122051": {
        "nombre": "POLO DESPEÑADEROS",
        "precio": 2340
    },
<<<<<<< HEAD
=======
    "411122037": {
        "nombre": "REMERA M.L. COMBINADA EL CARAMELO",
        "precio": 35900
    },
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "411122052": {
        "nombre": "POLO MANANTIALES",
        "precio": 2730
    },
    "411122054": {
        "nombre": "REMERA COLOMÉ",
        "precio": 990
    },
    "411122055": {
        "nombre": "POLO BASICA PIQUÉ",
        "precio": 5990
    },
<<<<<<< HEAD
=======
    "411122001": {
        "nombre": "POLO RAYADA CHARCAO",
        "precio": 825
    },
    "411106116": {
        "nombre": "BUZO CALAFATE",
        "precio": 143000
    },
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "411122003": {
        "nombre": "POLO CRIOLLA",
        "precio": 725
    },
    "411122004": {
        "nombre": "REMERA LANTANA M.C. CON RECORTES",
        "precio": 360
    },
    "411122005": {
        "nombre": "REMERA CARDA M/L C/CARTERA ESC. RED.",
        "precio": 450
    },
    "411122006": {
        "nombre": "REMERA M/L BASICA",
        "precio": 2200
    },
<<<<<<< HEAD
    "411122212": {
        "nombre": "CAMPERA FRESNO",
        "precio": 91500
    },
    "411122216": {
        "nombre": "REMERA ALERCE",
        "precio": 45500
    },
    "411122217": {
        "nombre": "REMERA GUATAMBU",
        "precio": 38000
    },
    "411122037": {
        "nombre": "REMERA M.L. COMBINADA EL CARAMELO",
        "precio": 35900
    },
    "411122219": {
        "nombre": "REMERA CURUPI",
        "precio": 36000
    },
    "411122220": {
        "nombre": "REMERA TIMBO",
        "precio": 35000
    },
    "411122221": {
        "nombre": "REMERA LAPACHO",
        "precio": 32000
    },
    "411122222": {
        "nombre": "REMERA NOGAL",
        "precio": 32000
    },
    "411122223": {
        "nombre": "REMERA SAUCE",
        "precio": 30500
    },
    "411122224": {
        "nombre": "REMERA QUEBRACHO",
        "precio": 31600
    },
    "411122225": {
        "nombre": "REMERA ALGARROBO",
        "precio": 39990
    },
=======
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "411122193": {
        "nombre": "REMERA MC RIO MALARGUE",
        "precio": 26200
    },
    "411122194": {
        "nombre": "REMERA MC RIO MOCORETA",
        "precio": 29800
    },
    "411122195": {
        "nombre": "REMERA MC RIO SAN JAVIER",
        "precio": 27200
    },
    "411122196": {
        "nombre": "REMERA ML RIO COIG",
        "precio": 30700
    },
    "411122197": {
        "nombre": "REMERA MANGA LARGA RIO SAN ANTONIO",
        "precio": 38200
    },
    "411122198": {
        "nombre": "POLO MC RIO HUA-HUM",
        "precio": 39990
    },
    "411122199": {
        "nombre": "POLO MC RIO SUQUIA",
        "precio": 36900
    },
    "411122200": {
        "nombre": "POLO MC RIO ABAUCAN",
        "precio": 45600
    },
<<<<<<< HEAD
    "411122142": {
        "nombre": "REMERA YATASTO",
        "precio": 4590
    },
    "411122085": {
        "nombre": "REMERA MANGA LARGA CON RECORTE",
        "precio": 2840
    },
    "411122086": {
        "nombre": "POLO CACERES MC CUELLO C/3 RAYAS",
        "precio": 17520
    },
    "411122087": {
        "nombre": "POLO MC CUELLO RAYAS CRUZADAS",
        "precio": 5990
    },
    "411122088": {
        "nombre": "POLO LUGONES MANGA LARGA",
        "precio": 18900
    },
    "411122089": {
        "nombre": "POLO MC CUELLO ROMBOS",
        "precio": 14000
    },
    "411122090": {
        "nombre": "POLO TITINA RAYADA CUELLO TEJIDO",
        "precio": 4760
    },
    "411122091": {
        "nombre": "POLO CONCEPCION -RAYADA CUELLO MIL RAYAS",
        "precio": 4760
    },
    "411122092": {
        "nombre": "REMERA BOREAL MANGA CORTA CON RECORTE",
        "precio": 2620
    },
    "411122093": {
        "nombre": "REMERA YATASTO - JERSEY RAYADO",
        "precio": 11900
    },
    "411122094": {
        "nombre": "REMERA RIVADAVIAV22",
        "precio": 11900
    },
    "411122096": {
        "nombre": "POLO SABIN CUELLO CONTRATONO",
        "precio": 9480
    },
    "411122097": {
        "nombre": "POLO ICHIGUALASTOV22",
        "precio": 5500
    },
    "411122098": {
        "nombre": "POLO PLUMERILLO RAYADO FINO",
        "precio": 17520
    },
    "411122099": {
        "nombre": "POLO ALMAFUERTE RAYADO ANCHO",
        "precio": 8160
    },
    "411122100": {
        "nombre": "REMERA HERNANDOV22",
        "precio": 6500
    },
    "411122168": {
        "nombre": "REMERA CHAPELCO",
        "precio": 25300
    },
    "411122169": {
        "nombre": "REMERA PEHUENIA",
        "precio": 28800
=======
    "411122201": {
        "nombre": "POLO ML LAGO QUILLEN",
        "precio": 43200
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "411122170": {
        "nombre": "REMERA CERRO CASTOR",
        "precio": 28500
    },
    "411122171": {
        "nombre": "REMERA LAS LEÑAS",
        "precio": 21300
    },
    "411122172": {
        "nombre": "REMERA COPAHUE",
        "precio": 18300
    },
    "411122173": {
        "nombre": "REMERA CERRO BAYO",
        "precio": 33600
    },
    "411122174": {
        "nombre": "REMERA LA HOYA",
        "precio": 29700
    },
<<<<<<< HEAD
    "411122201": {
        "nombre": "POLO ML LAGO QUILLEN",
        "precio": 43200
=======
    "411122142": {
        "nombre": "REMERA YATASTO",
        "precio": 4590
    },
    "411122168": {
        "nombre": "REMERA CHAPELCO",
        "precio": 25300
    },
    "411122169": {
        "nombre": "REMERA PEHUENIA",
        "precio": 28800
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "411122175": {
        "nombre": "REMERA POLO FIAMBALA",
        "precio": 49000
    },
    "411122176": {
        "nombre": "REMERA POLO URITORCO",
        "precio": 51000
    },
    "411122177": {
        "nombre": "REMERA POLO LOS MOLLES",
        "precio": 29400
    },
    "411122178": {
        "nombre": "REMERA POLO MONTE LEON",
        "precio": 41500
    },
    "411122179": {
        "nombre": "REMERA POLO LAGUNA BLANCA",
        "precio": 40800
    },
    "411122180": {
        "nombre": "REMERA CAVIAHUE",
        "precio": 18300
    },
    "411122242": {
        "nombre": "REMERA GOLFO SAN MATIAS",
        "precio": 49990
    },
<<<<<<< HEAD
=======
    "411122212": {
        "nombre": "CAMPERA FRESNO",
        "precio": 91500
    },
    "411122216": {
        "nombre": "REMERA ALERCE",
        "precio": 45500
    },
    "411122217": {
        "nombre": "REMERA GUATAMBU",
        "precio": 38000
    },
    "411122219": {
        "nombre": "REMERA CURUPI",
        "precio": 36000
    },
    "411122220": {
        "nombre": "REMERA TIMBO",
        "precio": 35000
    },
    "411122221": {
        "nombre": "REMERA LAPACHO",
        "precio": 32000
    },
    "411122222": {
        "nombre": "REMERA NOGAL",
        "precio": 32000
    },
    "411122223": {
        "nombre": "REMERA SAUCE",
        "precio": 30500
    },
    "411122224": {
        "nombre": "REMERA QUEBRACHO",
        "precio": 31600
    },
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "411138002": {
        "nombre": "POLO BASICA ÑANGAPIRI",
        "precio": 1015
    },
    "411138005": {
        "nombre": "POLO MANGA CORTA CERRITO",
        "precio": 1162
    },
    "411138006": {
        "nombre": "POLO MC SERRANO",
        "precio": 2530
    },
    "411138008": {
        "nombre": "REMERA POLO BASICA",
        "precio": 60500
    },
    "411122225": {
        "nombre": "REMERA ALGARROBO",
        "precio": 39990
    },
    "411138009": {
        "nombre": "POLO BASICA PIQUÉ MANGA LARGA",
        "precio": 56500
    },
    "411138010": {
        "nombre": "POLO CARAU",
        "precio": 6770
    },
    "411138013": {
        "nombre": "POLO PALMAR GRANDE",
        "precio": 37500
    },
    "411138014": {
        "nombre": "REMERA POLO PIAMONTE",
        "precio": 51000
    },
    "411138015": {
        "nombre": "POLO MC LAGO CARDIEL",
        "precio": 45900
    },
    "411138016": {
        "nombre": "POLO LAGO GUTIERREZ",
        "precio": 18960
    },
    "411138017": {
        "nombre": "REMERA RIO NEGRO",
        "precio": 45600
    },
    "411138018": {
        "nombre": "POLO MAGALLANES",
        "precio": 49200
    },
    "411138019": {
        "nombre": "POLO TINOGASTA",
        "precio": 49200
    },
    "411138020": {
        "nombre": "POLO ANTOFAGASTA",
        "precio": 49200
    },
    "411138021": {
        "nombre": "POLO LAS PIRQUITAS",
        "precio": 46800
    },
    "411138022": {
        "nombre": "POLO CALDEN",
        "precio": 53500
    },
    "411138023": {
        "nombre": "POLO PEHUEN",
        "precio": 53000
    },
    "411138024": {
        "nombre": "POLO ÑIRE",
        "precio": 49990
    },
    "411138025": {
        "nombre": "REMERA CUESTA DE MIRANDA",
        "precio": 48000
    },
    "411138027": {
        "nombre": "POLO YACANTO",
        "precio": 52500
    },
    "411138026": {
        "nombre": "POLO LOS HORNILLOS",
        "precio": 60500
    },
    "411138028": {
        "nombre": "POLO PIEDRAS MORAS",
        "precio": 54000
    },
    "411139002": {
        "nombre": "CAMPERA  CURUPAYTIV",
        "precio": 78000
    },
    "411139003": {
        "nombre": "BUZO FAMAILLA",
        "precio": 76000
    },
    "411139004": {
        "nombre": "POLO PAYOGASTA",
        "precio": 81500
    },
    "411140004": {
        "nombre": "REMERA BASICA ESCOTE REDONDO",
        "precio": 34500
    },
    "411140014": {
        "nombre": "REMERA C/BOLSILLO EL RECREO",
        "precio": 415
    },
    "411140015": {
        "nombre": "REMERA COMBINADA C/BOLSILLO EL TRIUNFO",
        "precio": 2200
    },
    "411140016": {
        "nombre": "REMERA M/C ESTAMPADA GLACIAR",
        "precio": 500
    },
    "411140017": {
        "nombre": "REMERA M/C ESTAMPADA CORTEZA",
        "precio": 460
    },
    "411140019": {
        "nombre": "POLO RAYADA ALGODONILLO M/L",
        "precio": 500
    },
    "411140020": {
        "nombre": "REMERA SAN JOSE MANGA CORTA",
        "precio": 3090
    },
    "411140021": {
        "nombre": "POLO COLON",
        "precio": 1200
    },
    "411140022": {
        "nombre": "REMERA MANGA CORTA FEDERACION",
        "precio": 575
    },
    "411140023": {
        "nombre": "REMERA MANGA CORTA CEIBAS",
        "precio": 830
    },
    "411140025": {
        "nombre": "REMERA RAYADA FEBRE",
        "precio": 830
    },
    "411140027": {
        "nombre": "REMERA ESTAMPADA RAICES",
        "precio": 620
    },
    "411140029": {
        "nombre": "REMERA ESTAMPADA EL SOLAR",
        "precio": 830
    },
    "411140030": {
        "nombre": "REMERA ESTAMPADA FEDERAL",
        "precio": 830
    },
    "411140031": {
        "nombre": "REMERA ESTAMPADA GALARZA",
        "precio": 1990
    },
    "411140100": {
        "nombre": "REMERA BASICA ESCOTE EN V",
        "precio": 36500
    },
    "411140101": {
        "nombre": "REMERA M/C COSQUIN",
        "precio": 1670
    },
    "411140102": {
        "nombre": "REMERA M/C DEAN FUNES",
        "precio": 1200
    },
    "411140103": {
        "nombre": "REMERA ML PICHANAS",
        "precio": 1420
    },
    "411140104": {
        "nombre": "REMERA POLO H. M/C C/BOLS",
        "precio": 1700
    },
    "411140105": {
        "nombre": "REMERA BELL VILLE",
        "precio": 2620
    },
    "411140106": {
        "nombre": "REMERA M/C HERNANDO",
        "precio": 25800
    },
    "411140107": {
        "nombre": "REMERA M/L SAMPACHO",
        "precio": 6280
    },
    "411140108": {
        "nombre": "POLO ML LA CUMBRE",
        "precio": 16900
    },
    "411140109": {
        "nombre": "POLO ML MACACHIN",
        "precio": 6280
    },
    "411140113": {
        "nombre": "REMERA FIGUEROA ESC RED REC LATERAL",
        "precio": 8900
    },
    "411140114": {
        "nombre": "REMERA GOYA COMBINADA",
        "precio": 6150
    },
    "411140115": {
        "nombre": "REMERA PIGUEV22",
        "precio": 11900
    },
    "411140116": {
        "nombre": "POLO JUNIN CARTERA CRUZADA",
        "precio": 17520
    },
    "411140117": {
        "nombre": "POLO AZOPARDO CON VIVOS",
        "precio": 5990
    },
    "411140118": {
        "nombre": "POLO NAVARRO COMBINADA",
        "precio": 17520
    },
    "411140119": {
        "nombre": "POLO CARRASCO CUELLO TEJIDO",
        "precio": 17520
    },
    "411140148": {
        "nombre": "REMERA PERITO MORENO",
        "precio": 30000
    },
    "411140110": {
        "nombre": "POLO ML TRENQUE LAUQUEN",
        "precio": 16900
    },
    "411140111": {
        "nombre": "POLO MC RIO GRANDE",
        "precio": 2160
    },
    "411140112": {
        "nombre": "POLO ML IRIARTE",
        "precio": 16900
    },
    "411140149": {
        "nombre": "REMERA PINO HACHADO",
        "precio": 28900
    },
    "411140150": {
        "nombre": "REMERA PUERTO MANZANO",
        "precio": 11900
    },
    "411140151": {
        "nombre": "REMERA PICO TRUNCADO",
        "precio": 6940
    },
    "411140152": {
        "nombre": "REMERA PELICURA",
        "precio": 27900
    },
    "411140185": {
        "nombre": "REMERA SANTA FE",
        "precio": 29990
    },
    "411140186": {
        "nombre": "REMERA BUENOS AIRES",
        "precio": 29990
    },
    "411140187": {
        "nombre": "REMERA CORDOBA",
        "precio": 32400
    },
    "411140189": {
        "nombre": "REMERA CORRIENTES",
        "precio": 33600
    },
    "411140190": {
        "nombre": "REMERA SANTA CRUZ",
        "precio": 32400
    },
    "411140191": {
        "nombre": "REMERA USHUAIA",
        "precio": 37200
    },
    "411140192": {
        "nombre": "POLO CALINGASTA",
        "precio": 42000
    },
    "411140193": {
        "nombre": "POLO PUENTE DEL INCA",
        "precio": 41500
    },
    "411140194": {
        "nombre": "POLO EL SHINCAL",
        "precio": 45600
    },
    "411140195": {
        "nombre": "POLO CACHEUTA",
        "precio": 45600
    },
    "411140196": {
        "nombre": "POLO LA CHILCA",
        "precio": 51800
    },
    "411140197": {
        "nombre": "REMERA SECLENTAS",
        "precio": 44900
    },
    "411140198": {
        "nombre": "REMERA VALLE DE UCO",
        "precio": 43900
    },
    "411140199": {
        "nombre": "REMERA BARILOCHE",
        "precio": 29300
    },
    "411140200": {
        "nombre": "POLO COIGÜE",
        "precio": 45500
    },
    "411140201": {
        "nombre": "POLO MAITEN",
        "precio": 48500
    },
    "411140202": {
        "nombre": "POLO IBERÁ PITÁ",
        "precio": 49900
    },
    "411140203": {
        "nombre": "POLO RAULÍ",
        "precio": 65000
    },
    "411140204": {
        "nombre": "POLO PETIRIBI",
        "precio": 45000
    },
    "411140205": {
        "nombre": "REMERA MOLINOS",
        "precio": 33500
    },
    "411140206": {
        "nombre": "REMERA ANGATASCO",
        "precio": 33500
    },
    "411140207": {
        "nombre": "REMERA CUESTA DEL OBISPO",
        "precio": 35000
    },
    "411140208": {
        "nombre": "REMERA VALLE DE LERMA",
        "precio": 34500
    },
    "411140209": {
        "nombre": "REMERA ROSARIO DEL TALA",
        "precio": 34500
    },
    "411140211": {
        "nombre": "REMERA CHICOANA",
        "precio": 34500
    },
    "411140212": {
        "nombre": "REMERA LOS ANDES",
        "precio": 39500
    },
    "411140213": {
        "nombre": "REMERA SIETE LAGOS",
        "precio": 32500
    },
    "411140214": {
        "nombre": "REMERA RUTA 40",
        "precio": 36000
    },
    "411140215": {
        "nombre": "REMERA ARGENTINA",
        "precio": 32500
    },
    "411140216": {
        "nombre": "REMERA COLOMÉ",
        "precio": 45000
    },
    "411140217": {
        "nombre": "POLO GLACIAR MARTIAL",
        "precio": 38000
    },
    "411140218": {
        "nombre": "POLO VOLCÁN DOMUYO",
        "precio": 44500
    },
    "411140219": {
        "nombre": "POLO PUNTA TOMBO",
        "precio": 45000
    },
    "411140220": {
        "nombre": "POLO CHOS MALAL",
        "precio": 46000
    },
    "411140221": {
        "nombre": "POLO GUACHIPAS",
        "precio": 59000
    },
    "411140222": {
        "nombre": "REMERA LONCOPUÉ",
        "precio": 50500
    },
    "411140223": {
        "nombre": "REMERA GOLFO SAN JOSÉ",
        "precio": 47000
    },
    "411141000": {
        "nombre": "BUZO 1/2 CIERRE POLAR EL BOQUERON",
        "precio": 62000
    },
    "411141001": {
        "nombre": "CAMPERA POLAR EL COYUNCO",
        "precio": 67000
    },
    "411141003": {
        "nombre": "CAMPERA CERRO CASTOR",
        "precio": 5490
    },
    "411142173": {
        "nombre": "POLO MC LAGO CORRENTOSO",
        "precio": 17520
    },
    "411168003": {
        "nombre": "REMERA LAGO PUELO M/C",
        "precio": 31700
    },
    "411141002": {
        "nombre": "CHALECO SELVA",
        "precio": 4540
    },
    "411168100": {
        "nombre": "REMERA SAN NICOLAS MANGA RANGLAN",
        "precio": 42500
    },
    "411168101": {
        "nombre": "REMERA PATOS",
        "precio": 29000
    },
    "452167000": {
        "nombre": "BOXER",
        "precio": 28500
    },
    "412514000": {
        "nombre": "PANTALÓN JARAMILLO",
        "precio": 62000
    },
    "412525000": {
        "nombre": "BOXER MANZANO ELASTICO MARCARIO",
        "precio": 800
    },
<<<<<<< HEAD
    "412139003": {
        "nombre": "SHORT CASTILLO RUSTICO",
        "precio": 2210
    },
    "412139004": {
        "nombre": "SHORT CASTILLO",
        "precio": 51500
=======
    "412118003": {
        "nombre": "PANTALÓN CON PUÑO EL FORTIN",
        "precio": 1360
    },
    "412118004": {
        "nombre": "PANTALÓN DURAND",
        "precio": 49700
    },
    "412118008": {
        "nombre": "PANTALÓN DURAND SIN PUÑO",
        "precio": 49700
    },
    "411122083": {
        "nombre": "REMERA  MC YATASTO",
        "precio": 10500
    },
    "412422003": {
        "nombre": "SLIP BLANQUILLO ELÁSTICO MARCARIO",
        "precio": 3990
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "412139005": {
        "nombre": "PANTALÓN NERVO RECTO",
        "precio": 62000
    },
<<<<<<< HEAD
    "412422003": {
        "nombre": "SLIP BLANQUILLO ELÁSTICO MARCARIO",
        "precio": 3990
=======
    "411553002": {
        "nombre": "BUZO MACACHIN RUSTICO",
        "precio": 890
    },
    "411554000": {
        "nombre": "REMERA CUELLO REDONDO M/C CORRAL",
        "precio": 800
    },
    "411122106": {
        "nombre": "POLO MEDRANO PIQUE CUELLO RAYAS",
        "precio": 5990
    },
    "411139007": {
        "nombre": "CAMPERA CORMORANES",
        "precio": 114500
    },
    "411139008": {
        "nombre": "PANTALÓN URITORCO",
        "precio": 94000
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "411530000": {
        "nombre": "REMERA RIO HONDO",
        "precio": 26300
    },
    "411530001": {
        "nombre": "REMERA TALACASTO",
        "precio": 27400
    },
    "411122083": {
        "nombre": "REMERA  MC YATASTO",
        "precio": 10500
    },
    "412106006": {
        "nombre": "CARGO BAGUALES RIPSTOP",
        "precio": 45300
    },
    "411553001": {
        "nombre": "CAMPERA BERBERIS CON CAPUCHA",
        "precio": 2650
    },
    "411553002": {
        "nombre": "BUZO MACACHIN RUSTICO",
        "precio": 890
    },
    "411554000": {
        "nombre": "REMERA CUELLO REDONDO M/C CORRAL",
        "precio": 800
    },
<<<<<<< HEAD
    "411530000": {
        "nombre": "REMERA RIO HONDO",
        "precio": 26300
    },
    "411530001": {
        "nombre": "REMERA TALACASTO",
        "precio": 27400
    },
    "411122106": {
        "nombre": "POLO MEDRANO PIQUE CUELLO RAYAS",
        "precio": 5990
    },
    "411139007": {
        "nombre": "CAMPERA CORMORANES",
        "precio": 114500
    },
    "411139008": {
        "nombre": "PANTALÓN URITORCO",
        "precio": 94000
=======
    "511122005": {
        "nombre": "REMERA MANGA CORTA CORPORATIVA",
        "precio": 20500
    },
    "511122006": {
        "nombre": "CHOMBA MANGA CORTA CORPORATIVA",
        "precio": 31000
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "411168103": {
        "nombre": "REMERA LAGO PUELO",
        "precio": 38400
    },
<<<<<<< HEAD
    "511122005": {
        "nombre": "REMERA MANGA CORTA CORPORATIVA",
        "precio": 20500
    },
    "511122006": {
        "nombre": "CHOMBA MANGA CORTA CORPORATIVA",
        "precio": 31000
=======
    "411514005": {
        "nombre": "BUZO FAMAILLA",
        "precio": 15900
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "411168104": {
        "nombre": "REMERA ARRAYÁN",
        "precio": 42000
    },
    "411168105": {
        "nombre": "REMERA CHAÑAR",
        "precio": 46000
    },
    "411168106": {
        "nombre": "POLO JACARANDÁ",
        "precio": 51000
    },
    "411140130": {
        "nombre": "REMERA YATASTO I22",
        "precio": 12900
    },
    "411140131": {
        "nombre": "REMERA CHUÑAS",
        "precio": 27900
    },
    "411140132": {
        "nombre": "REMERA HORNERO",
        "precio": 11500
    },
    "411140133": {
        "nombre": "REMERA TORDO",
        "precio": 29900
    },
    "411501002": {
        "nombre": "CAMPERA PLUMERILLO H COMBINADA",
        "precio": 850
    },
    "411501003": {
        "nombre": "REMERA CURUPÍ H C/O ML CON BOLSILLO",
        "precio": 4500
    },
    "411501006": {
        "nombre": "REMERA M/L BASICA",
        "precio": 360
    },
    "411501007": {
        "nombre": "REMERA CHILCA H MC. BOLSILLO CONTRATONO",
        "precio": 370
    },
    "411501009": {
        "nombre": "REMERA POLO HOMBRE M.C. ESTAMPA RAYA",
        "precio": 640
    },
    "411501012": {
        "nombre": "CAMPERA BERBERIS",
        "precio": 2650
    },
    "411501013": {
        "nombre": "POLO ALISO M.C. BOLSILLO OJAL",
        "precio": 2500
    },
    "411501014": {
        "nombre": "POLO BITONO M/C ARATA",
        "precio": 690
    },
    "411501016": {
        "nombre": "REMERA COMBINADA LOS TOROS",
        "precio": 460
    },
    "411501018": {
        "nombre": "REMERA COMBIMADA PUELEN",
        "precio": 830
    },
    "411501022": {
        "nombre": "REMERA C/BOLSILLO EL RECREO",
        "precio": 415
    },
    "411501024": {
        "nombre": "REMERA BASICA M.C. EL MORO",
        "precio": 830
    },
    "411501027": {
        "nombre": "REMERA COMBINADA EL CADILLAL",
        "precio": 830
    },
    "411501028": {
        "nombre": "BUZO NOTRO",
        "precio": 81500
    },
    "411140137": {
        "nombre": "REMERA PELICANOS",
        "precio": 4880
    },
    "411140138": {
        "nombre": "REMERA JOTES",
        "precio": 5860
    },
    "411140139": {
        "nombre": "REMERA CONDORES",
        "precio": 9840
    },
    "411140140": {
        "nombre": "POLO AGUILAS",
        "precio": 6220
    },
    "411140142": {
        "nombre": "REMERA POLO JACANAS",
        "precio": 25990
    },
    "411140143": {
        "nombre": "POLO PLAYEROS",
        "precio": 17520
    },
    "411140145": {
        "nombre": "POLO GAVILANES",
        "precio": 6820
    },
    "411140146": {
        "nombre": "POLO GAVIOTINES",
        "precio": 8300
    },
    "411501000": {
        "nombre": "REMERA MOLLE H RAYADA  C/O M/C",
        "precio": 440
    },
    "411501001": {
        "nombre": "CAMPERA NENEO H CON CIERRE",
        "precio": 4500
    },
    "411140134": {
        "nombre": "REMERA ANINGAS",
        "precio": 11500
    },
    "411140135": {
        "nombre": "REMERA CORMORANES",
        "precio": 8990
    },
    "411140136": {
        "nombre": "REMERA ÑANDUES",
        "precio": 5040
    },
    "411514002": {
        "nombre": "POLO MANANTIALES PIQUE BITONO",
        "precio": 1530
    },
    "411514003": {
        "nombre": "CAMPERA CURUPAYTÍ",
        "precio": 8550
    },
    "411514004": {
        "nombre": "CAMPERA TRAPICHE",
        "precio": 79990
    },
    "411514005": {
        "nombre": "BUZO FAMAILLA",
        "precio": 15900
    },
    "412122206": {
        "nombre": "PANTALÓN CALDEN RECTO",
        "precio": 75000
    },
    "412122207": {
        "nombre": "PANTALÓN CALDEN CON PUÑO",
        "precio": 75000
    },
    "811106010": {
        "nombre": "REMERA CON RECORTES LA VIOLETA",
        "precio": 1800
    },
    "811106059": {
        "nombre": "POLERON MARIA GRANDE -AMPLIO",
        "precio": 6490
    },
    "811106060": {
        "nombre": "POLERON CRSPO -SIN MANGAS",
        "precio": 7710
    },
    "811106061": {
        "nombre": "REMERON ELISA- ESCOTE V AMPLIO",
        "precio": 2630
    },
    "811106062": {
        "nombre": "BUZO VILLA MARIA",
        "precio": 8990
    },
    "811106063": {
        "nombre": "SACO FEDERACION CORTO",
        "precio": 6940
    },
    "811106064": {
        "nombre": "SACO IBICUY LARGO",
        "precio": 11900
    },
<<<<<<< HEAD
    "811106037": {
        "nombre": "BUZO TARTAGAL",
        "precio": 4290
    },
    "811106038": {
        "nombre": "SACO LAGO CACHI",
        "precio": 5590
=======
    "811106268": {
        "nombre": "CAMPERA RIO LAPATAIA",
        "precio": 88600
    },
    "811106037": {
        "nombre": "BUZO TARTAGAL",
        "precio": 4290
    },
    "811106038": {
        "nombre": "SACO LAGO CACHI",
        "precio": 5590
    },
    "811106230": {
        "nombre": "PONCHO RIO URUGUAY",
        "precio": 29990
    },
    "811106241": {
        "nombre": "REMERA SALIN",
        "precio": 31750
    },
    "811106242": {
        "nombre": "REMERA SIETE COLORES",
        "precio": 41400
    },
    "811106243": {
        "nombre": "MUSCULOSA ARACAR",
        "precio": 25990
    },
    "811106244": {
        "nombre": "REMERA MAIPO",
        "precio": 29000
    },
    "811106246": {
        "nombre": "REMERA PISSIS",
        "precio": 18000
    },
    "811106245": {
        "nombre": "REMERA CERRO ACAY",
        "precio": 29990
    },
    "811106247": {
        "nombre": "REMERA CHAMPAQUI",
        "precio": 26300
    },
    "811106248": {
        "nombre": "VESTIDO VALLECITO",
        "precio": 64000
    },
    "811106251": {
        "nombre": "CAMISA CAMPESTRE POPLIN CREPE",
        "precio": 32900
    },
    "811106274": {
        "nombre": "REMERA MIRASOL",
        "precio": 45000
    },
    "811106275": {
        "nombre": "POLERA PLUMERILLO",
        "precio": 45000
    },
    "811106276": {
        "nombre": "REMERA ACAIA BLANCA",
        "precio": 65500
    },
    "811106277": {
        "nombre": "POLO LLATEN",
        "precio": 57000
    },
    "811106249": {
        "nombre": "VESTIDO PENITENTES",
        "precio": 56900
    },
    "811106278": {
        "nombre": "POLERON AROMO",
        "precio": 68000
    },
    "811106279": {
        "nombre": "POLERON RETAMA",
        "precio": 98000
    },
    "811122013": {
        "nombre": "REMERA M/L RAYADA MALVA",
        "precio": 495
    },
    "811122014": {
        "nombre": "REMERA CHIRCA M M/L ESTAMPADA RAYAS 100% ALG",
        "precio": 595
    },
    "811122015": {
        "nombre": "CARDIGAN PUCARA M  MANGA LARGA 100% ALGODÓN",
        "precio": 598
    },
    "811122016": {
        "nombre": "POLO IRUPE M CUELLO CONTRATONO",
        "precio": 2830
    },
    "811122019": {
        "nombre": "REMERA RUBI M C/O CON BOLSILLO M.L.",
        "precio": 1130
    },
    "811106212": {
        "nombre": "REMERA RIO TUNUYAN",
        "precio": 9990
    },
    "811106250": {
        "nombre": "VESTIDO SAN FRANCISCO",
        "precio": 52400
    },
    "811106213": {
        "nombre": "REMERA RIO ATUEL",
        "precio": 11280
    },
    "811106214": {
        "nombre": "REMERA RIO JACHAL",
        "precio": 9120
    },
    "811106215": {
        "nombre": "POLO RIO TUPUNGATO",
        "precio": 45500
    },
    "811106217": {
        "nombre": "MEDIA POLERA RIO QUEQUEN",
        "precio": 16320
    },
    "811106218": {
        "nombre": "MEDIA POLERA RIO MINA CLAVERO",
        "precio": 16560
    },
    "811106219": {
        "nombre": "BUZO RIO IGUAZU",
        "precio": 42000
    },
    "811106172": {
        "nombre": "REMERON PAMPA GRANDE",
        "precio": 9990
    },
    "811106173": {
        "nombre": "REMERA PUNILLA",
        "precio": 7180
    },
    "811106174": {
        "nombre": "REMERA PRINGLES",
        "precio": 9960
    },
    "811106175": {
        "nombre": "REMERA PROVIDENCIA",
        "precio": 10900
    },
    "811106220": {
        "nombre": "CHALECO RIO GUALEGUAY",
        "precio": 22080
    },
    "811106221": {
        "nombre": "SACO RIO CHUBUT",
        "precio": 56160
    },
    "811106176": {
        "nombre": "REMERA POMPEYA",
        "precio": 25000
    },
    "811106177": {
        "nombre": "REMERA POSADAS",
        "precio": 42900
    },
    "811106178": {
        "nombre": "REMERA PARANACITO",
        "precio": 28000
    },
    "811106179": {
        "nombre": "TUNICA PINAMAR",
        "precio": 12580
    },
    "811106180": {
        "nombre": "SACO PIPINAS",
        "precio": 14160
    },
    "811106181": {
        "nombre": "PONCHO PARANA",
        "precio": 45000
    },
    "811106182": {
        "nombre": "MUSCULOSA PERGAMINO",
        "precio": 6720
    },
    "811106183": {
        "nombre": "REMERA PUELCHES",
        "precio": 14280
    },
    "811106184": {
        "nombre": "SUDADERA PICHIMAHUIDA",
        "precio": 11760
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "811106127": {
        "nombre": "POLO NATURAL",
        "precio": 6230
    },
    "811106128": {
        "nombre": "REMERA COLIBRI",
        "precio": 7190
    },
    "811106129": {
        "nombre": "REMERA BENTEVEO",
        "precio": 13000
    },
    "811106130": {
        "nombre": "REMERA CALANDRIA",
        "precio": 12000
    },
    "811106131": {
        "nombre": "REMERA SIRI",
        "precio": 16400
    },
    "811106133": {
        "nombre": "REMERON ELENA I22",
        "precio": 9990
    },
    "811106134": {
        "nombre": "POLERON PICAZO",
        "precio": 9580
    },
    "811106135": {
        "nombre": "BUZO CISNE",
        "precio": 35000
    },
    "811106132": {
        "nombre": "REMERON FLORENTINO",
        "precio": 9990
    },
    "811106136": {
        "nombre": "SACO CACHI I22",
        "precio": 8790
    },
    "811106137": {
        "nombre": "POLERON CRESPO I22",
        "precio": 8380
    },
    "811106138": {
        "nombre": "VESTIDO AUSTRAL",
        "precio": 11690
    },
    "811106139": {
        "nombre": "CAMPERA PETRELES",
        "precio": 36000
    },
    "811106140": {
        "nombre": "SACO FEDERACION I22",
        "precio": 15580
    },
    "811106141": {
        "nombre": "SACON TILCARA I22",
        "precio": 115000
    },
    "811106142": {
        "nombre": "PONCHO BRUGO I22",
        "precio": 94500
    },
    "811106172": {
        "nombre": "REMERON PAMPA GRANDE",
        "precio": 9990
    },
    "811106173": {
        "nombre": "REMERA PUNILLA",
        "precio": 7180
    },
    "811106174": {
        "nombre": "REMERA PRINGLES",
        "precio": 9960
    },
    "811106175": {
        "nombre": "REMERA PROVIDENCIA",
        "precio": 10900
    },
    "811106068": {
        "nombre": "VESTIDO ESTCACION LANILLA",
        "precio": 5430
    },
    "811106075": {
        "nombre": "REMERON PILAV22",
        "precio": 7900
    },
<<<<<<< HEAD
    "811106176": {
        "nombre": "REMERA POMPEYA",
        "precio": 25000
    },
    "811106177": {
        "nombre": "REMERA POSADAS",
        "precio": 42900
    },
    "811106178": {
        "nombre": "REMERA PARANACITO",
        "precio": 28000
    },
    "811106179": {
        "nombre": "TUNICA PINAMAR",
        "precio": 12580
    },
    "811106182": {
        "nombre": "MUSCULOSA PERGAMINO",
        "precio": 6720
    },
    "811106183": {
        "nombre": "REMERA PUELCHES",
        "precio": 14280
    },
    "811106184": {
        "nombre": "SUDADERA PICHIMAHUIDA",
        "precio": 11760
    },
    "811106180": {
        "nombre": "SACO PIPINAS",
        "precio": 14160
    },
    "811106181": {
        "nombre": "PONCHO PARANA",
        "precio": 45000
    },
    "811106230": {
        "nombre": "PONCHO RIO URUGUAY",
        "precio": 29990
    },
    "811106241": {
        "nombre": "REMERA SALIN",
        "precio": 31750
    },
    "811106242": {
        "nombre": "REMERA SIETE COLORES",
        "precio": 41400
    },
    "811106243": {
        "nombre": "MUSCULOSA ARACAR",
        "precio": 25990
    },
    "811106244": {
        "nombre": "REMERA MAIPO",
        "precio": 29000
    },
    "811106245": {
        "nombre": "REMERA CERRO ACAY",
        "precio": 29990
    },
    "811106246": {
        "nombre": "REMERA PISSIS",
        "precio": 18000
    },
    "811106247": {
        "nombre": "REMERA CHAMPAQUI",
        "precio": 26300
    },
    "811106248": {
        "nombre": "VESTIDO VALLECITO",
        "precio": 64000
    },
    "811106249": {
        "nombre": "VESTIDO PENITENTES",
        "precio": 56900
    },
    "811106251": {
        "nombre": "CAMISA CAMPESTRE POPLIN CREPE",
        "precio": 32900
    },
    "811106212": {
        "nombre": "REMERA RIO TUNUYAN",
        "precio": 9990
    },
    "811106250": {
        "nombre": "VESTIDO SAN FRANCISCO",
        "precio": 52400
    },
    "811106213": {
        "nombre": "REMERA RIO ATUEL",
        "precio": 11280
    },
    "811106214": {
        "nombre": "REMERA RIO JACHAL",
        "precio": 9120
    },
    "811106215": {
        "nombre": "POLO RIO TUPUNGATO",
        "precio": 45500
    },
    "811106217": {
        "nombre": "MEDIA POLERA RIO QUEQUEN",
        "precio": 16320
    },
    "811106218": {
        "nombre": "MEDIA POLERA RIO MINA CLAVERO",
        "precio": 16560
    },
    "811106219": {
        "nombre": "BUZO RIO IGUAZU",
        "precio": 42000
    },
    "811106274": {
        "nombre": "REMERA MIRASOL",
        "precio": 45000
    },
    "811106275": {
        "nombre": "POLERA PLUMERILLO",
        "precio": 45000
    },
    "811106276": {
        "nombre": "REMERA ACAIA BLANCA",
        "precio": 65500
    },
    "811106277": {
        "nombre": "POLO LLATEN",
        "precio": 57000
    },
    "811106220": {
        "nombre": "CHALECO RIO GUALEGUAY",
        "precio": 22080
    },
    "811106221": {
        "nombre": "SACO RIO CHUBUT",
        "precio": 56160
    },
    "811106278": {
        "nombre": "POLERON AROMO",
        "precio": 68000
    },
    "811106279": {
        "nombre": "POLERON RETAMA",
        "precio": 98000
    },
    "811118005": {
        "nombre": "CAMPERA PALMAR CUELLO ALTO",
        "precio": 3990
    },
    "811118006": {
        "nombre": "CAMPERA PALMAR",
        "precio": 54600
    },
    "811118007": {
        "nombre": "SACO IBICUY I22",
        "precio": 47760
    },
    "811118008": {
        "nombre": "BUZO RIO SAMBOROMBON",
        "precio": 27120
    },
    "811122003": {
        "nombre": "REMERA LAGO",
        "precio": 270
    },
    "811122056": {
        "nombre": "MUSCULOSA CAFAYATE",
        "precio": 1250
    },
    "811122057": {
        "nombre": "REMERA PUERTO IGUAZU",
        "precio": 1630
    },
    "811122058": {
        "nombre": "REMERON VILLA TRAFUL",
        "precio": 43600
    },
    "811122059": {
        "nombre": "REMERON QUILA QUINA",
        "precio": 2500
    },
    "811122103": {
        "nombre": "MUSCULOSA IRUYAV22",
        "precio": 6960
    },
    "811122105": {
        "nombre": "CAMISA ESCALADA COMBINADA",
        "precio": 6990
    },
    "811122107": {
        "nombre": "VESTIDO AVELLANEDA LARGO CON CARTERA",
        "precio": 75000
    },
    "811122108": {
        "nombre": "CAMISON SUEÑOS",
        "precio": 8500
    },
    "811122109": {
        "nombre": "REMERON CALAMAV22",
        "precio": 6960
    },
    "811122213": {
        "nombre": "MUSCULOSA LANIN",
        "precio": 35500
    },
    "811106268": {
        "nombre": "CAMPERA RIO LAPATAIA",
        "precio": 88600
    },
    "811108050": {
        "nombre": "POLAR UBAJAY",
        "precio": 3340
    },
    "811118001": {
        "nombre": "CAMPERA LA CAMILA",
        "precio": 8430
    },
    "811118003": {
        "nombre": "CAMPERA ORAN",
        "precio": 87500
    },
    "811118004": {
        "nombre": "SACON TILCARA",
        "precio": 80000
    },
    "811122214": {
        "nombre": "MUSCULOSA FITZ ROY",
        "precio": 37900
    },
    "811122215": {
        "nombre": "REMERA RECLUS",
        "precio": 26700
    },
    "811122216": {
        "nombre": "REMERA LAS TOTORAS",
        "precio": 32200
    },
    "811122217": {
        "nombre": "MUSCULOSA CERRO TORRE",
        "precio": 30900
    },
    "811122218": {
        "nombre": "REMERA INCAHUASI",
        "precio": 24300
    },
    "811122219": {
        "nombre": "MUSCULOSA CATEDRAL",
        "precio": 38700
    },
    "811122220": {
        "nombre": "REMERA TRONADOR",
        "precio": 42900
    },
    "811122046": {
        "nombre": "REMERA BASICA ESC RED. M.L.",
        "precio": 32200
    },
    "811122047": {
        "nombre": "REMERA BASICA ESCOTE REDONDO",
        "precio": 32000
    },
    "811122049": {
        "nombre": "REMERA BASICA ESCOTE EN V",
        "precio": 33500
    },
    "811122050": {
        "nombre": "REMERA LA CAROLINA",
        "precio": 6900
    },
    "811122013": {
        "nombre": "REMERA M/L RAYADA MALVA",
        "precio": 495
    },
    "811122014": {
        "nombre": "REMERA CHIRCA M M/L ESTAMPADA RAYAS 100% ALG",
        "precio": 595
    },
    "811122015": {
        "nombre": "CARDIGAN PUCARA M  MANGA LARGA 100% ALGODÓN",
        "precio": 598
    },
    "811122016": {
        "nombre": "POLO IRUPE M CUELLO CONTRATONO",
        "precio": 2830
    },
    "811122019": {
        "nombre": "REMERA RUBI M C/O CON BOLSILLO M.L.",
        "precio": 1130
    },
    "811122092": {
        "nombre": "REMERA PETUNIA",
        "precio": 41000
    },
    "811122093": {
        "nombre": "REMERA ROSA DE RIO",
        "precio": 42500
    },
    "811122094": {
        "nombre": "MUSCULOSA GALVEZ AMPLIA ESCOTE V",
        "precio": 32900
    },
    "811122095": {
        "nombre": "MUSCULOSA VEDIAV22",
        "precio": 3150
    },
    "811122096": {
        "nombre": "REMERON FLORENTINOV22",
        "precio": 6690
    },
    "811122097": {
        "nombre": "REMERON ABASTO",
        "precio": 9990
    },
    "811122288": {
        "nombre": "BUZO PASPALUM",
        "precio": 55000
    },
=======
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "811138001": {
        "nombre": "POLO TREBOL BLANCO",
        "precio": 46500
    },
    "811139101": {
        "nombre": "BUZO ACONQUIJAV22",
        "precio": 9990
    },
    "811139102": {
        "nombre": "BUZO JUVENILES",
        "precio": 50200
    },
    "811139103": {
        "nombre": "VESTIDO GALLARETA",
        "precio": 10990
    },
    "811139104": {
        "nombre": "BUZO PAMPA",
        "precio": 10640
    },
    "811139105": {
        "nombre": "BUZO CALAMA I22",
        "precio": 11900
    },
    "811139106": {
        "nombre": "MUSCULOSA PACANAS",
        "precio": 7160
    },
    "811139107": {
        "nombre": "BUZO PRIMAVERA",
        "precio": 13560
    },
    "811139108": {
        "nombre": "REMERA PORTEÑA",
        "precio": 32000
    },
    "811139109": {
        "nombre": "BUZO PEHUAJO",
        "precio": 30200
    },
    "811139110": {
        "nombre": "VESTIDO LARGO PEDREGAL",
        "precio": 19440
    },
    "811139111": {
        "nombre": "VESTIDO CORTO PILCOMAYO",
        "precio": 12720
    },
    "811139112": {
        "nombre": "VESTIDO LARGO PORTEZUELO",
        "precio": 52400
    },
    "811139113": {
        "nombre": "SOLERO PAULINA",
        "precio": 11450
    },
    "811122065": {
        "nombre": "REMERA TUCLAME",
        "precio": 21500
    },
    "811122066": {
        "nombre": "REMERA PASO VIEJO",
        "precio": 1730
    },
    "811122071": {
        "nombre": "REMERON PONCHO",
        "precio": 2990
    },
    "811122072": {
        "nombre": "MUSCULOSA CAPILLA CON CAPA SUPERPUESTA",
        "precio": 2500
    },
    "811122073": {
        "nombre": "REMERA JESUS MARIA ESCOTE V CON BOTONES",
        "precio": 1720
    },
    "811122074": {
        "nombre": "REMERA NACIONAL ESCOTE V DOBLE",
        "precio": 1620
    },
    "811122134": {
        "nombre": "REMERA RIO GRANDE",
        "precio": 26000
    },
    "811122135": {
        "nombre": "REMERA RIO PILCOMAYO",
        "precio": 32900
    },
    "811122268": {
        "nombre": "REMERa LOS GLACIARES",
        "precio": 37200
    },
    "811122269": {
        "nombre": "REMARA YAGANES",
        "precio": 39600
    },
    "811122270": {
        "nombre": "REMERA NAMUNCURA",
        "precio": 62800
    },
    "811122271": {
        "nombre": "REMERA CERRO PISTARINI",
        "precio": 72700
    },
    "811122272": {
        "nombre": "SACO CHUBUT",
        "precio": 85200
    },
    "811122237": {
        "nombre": "REMERA LA ANGOSTURA",
        "precio": 37500
    },
    "811122238": {
        "nombre": "REMERA LOS ANTIGUOS",
        "precio": 37500
    },
    "811122239": {
        "nombre": "POLERA GAIMAN",
        "precio": 38000
    },
    "811122240": {
        "nombre": "REMERON EL MAITEN",
        "precio": 33600
    },
    "811122241": {
        "nombre": "REMERON CERRO ESCORIAL",
        "precio": 56700
    },
    "811122242": {
        "nombre": "MEDIA POLERA SOCOMPA",
        "precio": 42000
    },
    "811122243": {
        "nombre": "REMERON CERRO GALAN",
        "precio": 43700
    },
    "811122244": {
        "nombre": "POLO TRES CRUCES",
        "precio": 51600
    },
    "811122246": {
        "nombre": "BUZO LAGO ESPEJO",
        "precio": 65500
    },
    "811122247": {
        "nombre": "CHALECO LAGO VERDE",
        "precio": 35800
    },
    "842106016": {
        "nombre": "CUELLO POLAR PAMPERO",
        "precio": 13500
    },
    "812537001": {
        "nombre": "PANTALÓN CEIBO",
        "precio": 66000
    },
    "812147000": {
        "nombre": "PANTALÓN CRUZ DEL EJE",
        "precio": 3340
    },
    "812147001": {
        "nombre": "PANTALÓN RIO ARRECIFES",
        "precio": 25920
    },
    "812514000": {
        "nombre": "PANTALÓN POTRERILLOS",
        "precio": 70000
    },
    "812514001": {
        "nombre": "SHORT MIRAFLORES",
        "precio": 8900
    },
    "812514002": {
        "nombre": "PANTALÓN CUYAYA ANCHO",
        "precio": 11900
    },
    "812520000": {
        "nombre": "PANTALÓN LA REFORMA",
        "precio": 2160
    },
    "812520001": {
        "nombre": "PANTALÓN LA SORTIJA",
        "precio": 1110
    },
    "812501000": {
        "nombre": "PANTALÓN RUSTICO",
        "precio": 650
    },
    "812501001": {
        "nombre": "BUZO ACEBO M CON CAPUCHA OVERSIZED",
        "precio": 800
    },
    "812505000": {
        "nombre": "PANTALÓN MOLLE",
        "precio": 69000
    },
    "812553000": {
        "nombre": "PANTALÓN CORONILLO JOGGING CON PUÑO",
        "precio": 56200
    },
    "813106010": {
        "nombre": "BUZO M. C/V MICROPOLAR",
        "precio": 2100
    },
    "812106057": {
        "nombre": "PANTALÓN PLOTTIER",
        "precio": 14400
    },
    "812166000": {
        "nombre": "PANTALÓN TALAMPAYA",
        "precio": 11990
    },
    "812166001": {
        "nombre": "FALDA LAS CUEVAS",
        "precio": 2990
    },
    "812166005": {
        "nombre": "PANTALÓN ESQUINAS BOLSILLOS APLICADOS",
        "precio": 14280
    },
    "812166006": {
        "nombre": "SHORT PELLEGRINI",
        "precio": 18000
    },
    "812522210": {
        "nombre": "PANTALÓN LAGO ARGENTINO",
        "precio": 48900
    },
    "812537000": {
        "nombre": "PANTALÓN GAVIOTAS",
        "precio": 42300
    },
    "812167001": {
        "nombre": "SHORT M. RIBB",
        "precio": 295
    },
    "813106077": {
        "nombre": "CAMPERA JACARANDÁ",
        "precio": 123000
    },
    "813106078": {
        "nombre": "CHALECO JAZMIN",
        "precio": 98000
    },
    "812118000": {
        "nombre": "JOGGING LA VIÑA",
        "precio": 1450
    },
    "812118001": {
        "nombre": "PANTALÓN SALTA",
        "precio": 63000
    },
    "812118002": {
        "nombre": "PANTALÓN ORO VERDE CARGO",
        "precio": 43900
    },
    "812118003": {
        "nombre": "PANTALÓN DIAMANTE RECTO",
        "precio": 46800
    },
    "812106047": {
        "nombre": "PANTALÓN FLAMENCO",
        "precio": 8390
    },
    "812122205": {
        "nombre": "ENTERITO CERRO CARACOLES",
        "precio": 40900
    },
    "813106079": {
        "nombre": "CAMPERA GLICINA",
        "precio": 135000
    },
    "812122206": {
        "nombre": "SHORT VENTISQUERO",
        "precio": 35000
    },
    "812122209": {
        "nombre": "PANTALÓN LAGO FAGNANO",
        "precio": 46200
    },
    "812139000": {
        "nombre": "SHORT VILLAGUAY",
        "precio": 16500
    },
    "812139001": {
        "nombre": "PANTALÓN LA MADRID AMPLIO CON VIVO",
        "precio": 45000
    },
    "812139002": {
        "nombre": "SHORT MIRAFLORESV22",
        "precio": 6990
    },
    "812139003": {
        "nombre": "PANTALÓN LAMADRID I22",
        "precio": 16560
    },
    "812139004": {
        "nombre": "PANTALÓN ESQUINA I22",
        "precio": 16990
    },
    "812139005": {
        "nombre": "PANTALÓN CORTO PERICO",
        "precio": 10680
    },
    "812139006": {
        "nombre": "BABUCHA PUERTO IGUAZU",
        "precio": 12720
    },
    "812139007": {
        "nombre": "FALDA PEÑAS BLANCAS",
        "precio": 12240
    },
    "812139008": {
        "nombre": "SHORT PUCARA",
        "precio": 21500
    },
    "812139009": {
        "nombre": "PANTALÓN RIO SALADO",
        "precio": 20880
    },
    "812139013": {
        "nombre": "PANTALÓN MENDOZA",
        "precio": 66000
    },
    "812139012": {
        "nombre": "PANTALÓN NEUQUEN",
        "precio": 79200
    },
    "812139014": {
        "nombre": "SHORT PAMPEANO",
        "precio": 50500
    },
    "812139015": {
        "nombre": "PANTALÓN VIRA VIRA",
        "precio": 75000
    },
    "812139016": {
        "nombre": "PANTALÓN NEUQUEN",
        "precio": 68500
    },
    "812139017": {
        "nombre": "PANTALÓN PENINSULA VALDEZ",
        "precio": 74000
    },
    "812106075": {
        "nombre": "PANTALÓN MERCEDARIO",
        "precio": 56600
    },
    "812106077": {
        "nombre": "PANTALÓN VELADERO",
        "precio": 41900
    },
    "812106086": {
        "nombre": "PANTALÓN JAZMIN AZUL",
        "precio": 63000
    },
    "811555000": {
        "nombre": "REMERA AMARILIS M.C. ESCOTE V ESPALDA",
        "precio": 387
    },
    "811555001": {
        "nombre": "CARDIGAN ML ESMERALDA",
        "precio": 725
    },
    "811555003": {
        "nombre": "REMERA C/VOLADO MANGAS LA CARLOTA",
        "precio": 520
    },
    "811556000": {
        "nombre": "MEDIO PONCHO MOCOVI",
        "precio": 1040
    },
    "812106025": {
        "nombre": "PANTALÓN BOGADO LARGO CROP",
        "precio": 18900
    },
    "811547001": {
        "nombre": "REMERA POLO M. M/C PIQUE",
        "precio": 600
    },
    "811547002": {
        "nombre": "REMERA BETULA M C/O AMPLIO M. L.",
        "precio": 420
    },
    "811547003": {
        "nombre": "POLO BASICA AURELIA",
        "precio": 620
    },
    "812106023": {
        "nombre": "PANTALÓN SALVADOR- AMPLIO CON BOLSILLOS",
        "precio": 4060
    },
    "812106060": {
        "nombre": "PANTALÓN RIO CHICO",
        "precio": 21120
    },
    "811532000": {
        "nombre": "REMERA AMAPOLA M M/C C/O",
        "precio": 350
    },
    "811532002": {
        "nombre": "REMERA CEREZO M ESC.REDONDO M.L.",
        "precio": 575
    },
    "811533008": {
        "nombre": "REMERA CERRO OTTO",
        "precio": 28990
    },
    "811537001": {
        "nombre": "BUZO TARTAGAL I22",
        "precio": 38960
    },
    "811537002": {
        "nombre": "BUZO AGUAPE",
        "precio": 54000
    },
    "811544000": {
        "nombre": "CAMISA CRUZ SIN MANGAS",
        "precio": 2320
    },
    "811544001": {
        "nombre": "REMERA PATAGONES MANGA CAIDA",
        "precio": 2590
    },
    "811544002": {
        "nombre": "REMERA DORREGO CON PUNTILLA",
        "precio": 2580
    },
    "811544003": {
        "nombre": "REMERA FORTIN CON BOLSILLO",
        "precio": 1790
    },
    "811544004": {
        "nombre": "REMERA ROSALES RANGLAN CON VUELO",
        "precio": 1730
    },
    "811544005": {
        "nombre": "REMERA PUNTA ALTA CON VOLADO Y CUELLO TEJIDO",
        "precio": 1880
    },
    "811544110": {
        "nombre": "VESTIDO TUMBAYA LARGO CON NUDO",
        "precio": 65000
    },
    "811553000": {
        "nombre": "CAMPERA SALVIA",
        "precio": 2350
    },
    "811553001": {
        "nombre": "BUZO CANGURO HUCAL",
        "precio": 3300
    },
    "811533009": {
        "nombre": "REMERA TUPUNGATO",
        "precio": 29990
    },
    "811533010": {
        "nombre": "REMERA LOS PATOS",
        "precio": 25400
    },
    "811537000": {
        "nombre": "BUZO TERMAS AMPLIO PLUSH",
        "precio": 6890
    },
    "811520126": {
        "nombre": "REMERA CERRO CHUSCA",
        "precio": 30000
    },
    "811525009": {
        "nombre": "POLO BASICA LA CALETA",
        "precio": 8790
    },
    "811525010": {
        "nombre": "POLO NATIVA SIN MANGAS",
        "precio": 7990
    },
    "811525011": {
        "nombre": "MUSCULOSA CAIMANCITO EVASÉ",
        "precio": 8500
    },
    "811520127": {
        "nombre": "REMERA CERRO TUZGLE",
        "precio": 28700
    },
    "811536001": {
        "nombre": "BUZO CERRO LOPEZ",
        "precio": 84700
    },
    "811536002": {
        "nombre": "PONCHO CERRO VENTANA",
        "precio": 53700
    },
    "811525003": {
        "nombre": "REMERA POLO NATIVA",
        "precio": 63000
    },
    "811525004": {
        "nombre": "MUSCULOSA CURUPÍ ESCOTE CUADRADO",
        "precio": 4290
    },
    "811525005": {
        "nombre": "MUSCULOSA ÑANDUBAY ESCOTE C/VIVOS ANCHOS",
        "precio": 4690
    },
    "811525014": {
        "nombre": "REMRA POLO NATIVA",
        "precio": 51000
    },
    "811525015": {
        "nombre": "REMERA MARGARITA",
        "precio": 39990
    },
    "811525016": {
        "nombre": "REMERA REINA MORA",
        "precio": 45000
    },
    "811168002": {
        "nombre": "REMERA VIALE- CON PUNTILLA EN LA MANGA",
        "precio": 9500
    },
    "811168003": {
        "nombre": "REMERA PUIGARI-  ESCOTE V CON PUNTILLA",
        "precio": 9900
    },
    "811168004": {
        "nombre": "REMERA JESUS MARÍAV22",
        "precio": 6990
    },
    "811168005": {
        "nombre": "MUSCULOSA ALBERDI LARGA TIPO TUNICA",
        "precio": 9900
    },
    "811168006": {
        "nombre": "ENTERITO OROÑO",
        "precio": 13490
    },
    "811168009": {
        "nombre": "REMERA ALEGRE",
        "precio": 8860
    },
    "811178001": {
        "nombre": "REMERON MAQUI VOLADO EN MANGAS",
        "precio": 415
    },
    "811178002": {
        "nombre": "REMERA BEGONIA MANGA RANGLAN CON NUDO",
        "precio": 1450
    },
    "811178003": {
        "nombre": "REMERA CORTADERA SIN MANGAS LARGA CON TAJO",
        "precio": 1310
    },
    "811178004": {
        "nombre": "MUSCULOSA ORQUIDEA ESC, V EN ESPALDA",
        "precio": 380
    },
    "811501005": {
        "nombre": "CAMPERA  PARANA CANGURO C/CAPUCHA M",
        "precio": 900
    },
    "811501009": {
        "nombre": "REMERA PETUNIA M.C CUELLO REDONDO EVASE",
        "precio": 1630
    },
    "811501010": {
        "nombre": "REMERA ROSA DE RIO M.C CUELLO V EVASE",
        "precio": 530
    },
    "811501011": {
        "nombre": "CAMPERA SALVIA CON CAPUCHA",
        "precio": 18900
    },
    "811168007": {
        "nombre": "REMERA ESTEROS",
        "precio": 36600
    },
    "811166070": {
        "nombre": "REMERA PUERTO PIRAMIDES",
        "precio": 46600
    },
    "811166071": {
        "nombre": "REMERA TREVELIN",
        "precio": 53300
    },
    "811166072": {
        "nombre": "REMERA SIERRA DE LA QUIJADAS",
        "precio": 32800
    },
    "811166073": {
        "nombre": "REMERA CAMPOS DEL TUYU",
        "precio": 43200
    },
    "811166074": {
        "nombre": "VESTIDO PATAGONIA",
        "precio": 127200
    },
    "811166075": {
        "nombre": "VESTIDO SAN LUIS",
        "precio": 79700
    },
    "811166076": {
        "nombre": "REMERA CARACOLILLO",
        "precio": 54000
    },
    "811166077": {
        "nombre": "REMERA ARRAYAN",
        "precio": 49000
    },
    "811166078": {
        "nombre": "MUSCULOSA TULIPANES",
        "precio": 32000
    },
    "811166079": {
        "nombre": "REMERA GERBERA",
        "precio": 35000
    },
    "811167001": {
        "nombre": "REMERA BASICA M C/O",
        "precio": 280
    },
    "811167002": {
        "nombre": "REMREA M C/V C/ PUNTILLA",
        "precio": 340
    },
    "811167003": {
        "nombre": "MUSCULOSA BASICA M. RIBB",
        "precio": 250
    },
    "811167005": {
        "nombre": "MUSCULOSA CERRADA M. RIBB",
        "precio": 250
    },
    "811167006": {
        "nombre": "CANGURO CON CUERRE M. RIBB",
        "precio": 620
    },
    "811167007": {
        "nombre": "CADIGAN C/BOTONES M. RIBB",
        "precio": 520
    },
    "811501015": {
        "nombre": "REMERA BASICA ESC RED. M.L.",
        "precio": 1800
    },
    "811501016": {
        "nombre": "REMERA BASICA ESC RED. M.C.",
        "precio": 550
    },
    "811501017": {
        "nombre": "REMERA BASICA ESC. V M.L.",
        "precio": 1800
    },
    "811501018": {
        "nombre": "REMERA BASICA ESC. V M.C.",
        "precio": 795
    },
    "811501019": {
        "nombre": "MUSCULOSA LA CUMBRECITA",
        "precio": 4990
    },
    "811501020": {
        "nombre": "REMERA RIO TEUCO",
        "precio": 42700
    },
    "811505002": {
        "nombre": "BUZO LAGO ROCA",
        "precio": 64400
    },
    "811505003": {
        "nombre": "CAMPERON RIO CARCARAÑA",
        "precio": 81400
    },
    "811505004": {
        "nombre": "BUZO QUILIMBAI",
        "precio": 74000
    },
    "811506000": {
        "nombre": "REMERA ALMENDRO M C/V AMPLIO",
        "precio": 440
    },
    "811506001": {
        "nombre": "REMERA SUSPIROS CUELLO PROFUNDO MGA.3/4",
        "precio": 425
    },
    "811506002": {
        "nombre": "REMERA CURUPI M.L.",
        "precio": 4500
    },
    "811506003": {
        "nombre": "REMERA SANTA ELENA MGA 3/4",
        "precio": 1990
    },
    "811506005": {
        "nombre": "REMERA CON VOLADOS SANTA ROSA",
        "precio": 1990
    },
    "811506007": {
        "nombre": "REMERA ESC V C/TIRA LA TORERA",
        "precio": 540
    },
    "811508005": {
        "nombre": "REMERA BEGONIA",
        "precio": 40000
    },
    "811508006": {
        "nombre": "REMERA HORTENSIA",
        "precio": 40000
    },
    "811508007": {
        "nombre": "REMERA CAMPANILLAS",
        "precio": 42500
    },
    "811506004": {
        "nombre": "REMERA M.L. LAURENTINA",
        "precio": 8900
    },
    "811508008": {
        "nombre": "REMERA CRISANTEMO",
        "precio": 58500
    },
    "811508009": {
        "nombre": "POLO TREBOL ROJO",
        "precio": 49000
    },
    "811508010": {
        "nombre": "VESTIDO SIERRAS BAYAS",
        "precio": 57000
    },
    "811521000": {
        "nombre": "MUSCULOSA VEDIA ESCOTE REDONDO",
        "precio": 8900
    },
    "811521001": {
        "nombre": "REMERA PUERTO IGUAZU II",
        "precio": 2500
    },
    "811521002": {
        "nombre": "REMERON FLORENTINO ESCOTE PROFUNDO",
        "precio": 3390
    },
    "811522245": {
        "nombre": "POLERON LAGUNA AZUL",
        "precio": 54900
    },
    "811522248": {
        "nombre": "BUZO LAGUNA DE LOS TRES",
        "precio": 47800
    },
    "811517000": {
        "nombre": "BUZO RIO SENGUER",
        "precio": 54400
    },
    "811514108": {
        "nombre": "POLO OVERSIZE",
        "precio": 1890
    },
    "811514109": {
        "nombre": "REMERON CALAMA MANGA 3/4",
        "precio": 2490
    },
    "811520000": {
        "nombre": "REMERA FRESNO M MANGA LARGA VANISE",
        "precio": 440
    },
    "811520002": {
        "nombre": "REMERA NACAR",
        "precio": 6900
    },
    "811520005": {
        "nombre": "REMERA LA CONSTANCIA",
        "precio": 3990
    },
    "811520007": {
        "nombre": "REMERA SUBLIMADA LA EMILIA",
        "precio": 1310
    },
    "811520008": {
        "nombre": "REMERA LA LUISA",
        "precio": 999
    },
    "811520009": {
        "nombre": "REMERA LA SOFIA",
        "precio": 2500
    },
    "811520010": {
        "nombre": "REMERA LA TRINIDAD",
        "precio": 950
    },
    "811520011": {
        "nombre": "REMERA LA MARUJA",
        "precio": 720
    },
    "811520012": {
        "nombre": "MEDIO PONCHO LA CORTADERA",
        "precio": 3900
    },
    "811151001": {
        "nombre": "BUZO ESC. REDONDO CORRENTOSO SIN CAPUCHA",
        "precio": 530
    },
    "811507000": {
        "nombre": "BUZA PEPERINA",
        "precio": 85000
    },
    "811514104": {
        "nombre": "CAMPERA VILLAVICENCIO",
        "precio": 96000
    },
    "811520006": {
        "nombre": "REMERA LA DELFINA",
        "precio": 6900
    },
    "811520013": {
        "nombre": "REMERA CALEUFÚ",
        "precio": 1250
    },
    "811520014": {
        "nombre": "REMERON PEÑAS BLANCAS",
        "precio": 1650
    },
    "811514105": {
        "nombre": "BUZO ACONQUIJA",
        "precio": 16560
    },
    "811139117": {
        "nombre": "BUZO RIO RECONQUISTA",
        "precio": 45900
    },
    "811139121": {
        "nombre": "MUSCULOSA GENERAL ACHE",
        "precio": 43200
    },
    "811139122": {
        "nombre": "VESTIDO MISIONES",
        "precio": 70800
    },
    "811139123": {
        "nombre": "CHALECO DALIA",
        "precio": 46000
    },
    "811139124": {
        "nombre": "REMERA AMAPOLA",
        "precio": 60000
    },
    "811139125": {
        "nombre": "CAMPERA CORCOVADO",
        "precio": 81000
    },
    "811139126": {
        "nombre": "BUZO LAGO GUTIERREZ",
        "precio": 67500
    },
    "811140000": {
        "nombre": "REMERA POLO M. M/C ALGODON",
        "precio": 590
    },
    "811140002": {
        "nombre": "MUSCULOSA M. COMB. JERSEY",
        "precio": 250
    },
    "811140003": {
        "nombre": "REMERA M. M/JAPONESA JERSEY",
        "precio": 250
    },
    "811140004": {
        "nombre": "REMERA M. S/M",
        "precio": 270
    },
    "811140005": {
        "nombre": "REMERA M. M/3/4",
        "precio": 242
    },
    "811140008": {
        "nombre": "REMERA ESCOTE V. M. M/C JERSEY",
        "precio": 280
    },
    "811140010": {
        "nombre": "REMERA CUELLO REDONDO PETUNIA",
        "precio": 2050
    },
    "811140011": {
        "nombre": "REMERA ROSA DE RIO M.C CUELLO V EVASE",
        "precio": 5200
    },
    "811140012": {
        "nombre": "REMERA PICAFLOR M.C. ESPALDO CON NUDOS",
        "precio": 387
    },
    "811140015": {
        "nombre": "REMERA SAUCO M.L.",
        "precio": 1290
    },
    "811140017": {
        "nombre": "REMERA MARI MARI",
        "precio": 1850
    },
    "811140019": {
        "nombre": "REMERA LA CATITA",
        "precio": 990
    },
    "811140020": {
        "nombre": "REMERA ESCOTE V MAYACO",
        "precio": 415
    },
    "811140021": {
        "nombre": "MUSCULOSA LA PAZ",
        "precio": 1850
    },
    "811140023": {
        "nombre": "REMERA LA CRIOLLA",
        "precio": 2500
    },
    "811140024": {
        "nombre": "REMERA ÑANCAY",
        "precio": 18000
    },
    "811140025": {
        "nombre": "REMERA LA LAGUNA",
        "precio": 2100
    },
    "811140026": {
        "nombre": "REMERA CHAJARI",
        "precio": 795
    },
    "811140027": {
        "nombre": "MUSCULOSA LA MARGARITA",
        "precio": 2030
    },
    "811140028": {
        "nombre": "SACO LAS VERTIENTES",
        "precio": 10800
    },
    "811140036": {
        "nombre": "REMERA LEYENDA COMBINADA",
        "precio": 10300
    },
    "811140037": {
        "nombre": "SACO PROVINCIA CON BOTONES",
        "precio": 2320
    },
    "811140038": {
        "nombre": "REMERON PILA AMPLIO RAYADO",
        "precio": 1880
    },
<<<<<<< HEAD
    "811147021": {
        "nombre": "MUSCULOSA BARRANQUERAS",
        "precio": 37500
    },
    "811140036": {
        "nombre": "REMERA LEYENDA COMBINADA",
        "precio": 10300
    },
    "811147022": {
        "nombre": "MUSCULOSA RIO BERMEJITO",
        "precio": 33000
    },
    "811147023": {
        "nombre": "REMERA GIRASOLES",
        "precio": 41500
    },
    "811147024": {
        "nombre": "REMERA CARVELINA",
=======
    "811122288": {
        "nombre": "BUZO PASPALUM",
        "precio": 55000
    },
    "811122268": {
        "nombre": "REMERa LOS GLACIARES",
        "precio": 37200
    },
    "811122269": {
        "nombre": "REMARA YAGANES",
        "precio": 39600
    },
    "811122270": {
        "nombre": "REMERA NAMUNCURA",
        "precio": 62800
    },
    "811122271": {
        "nombre": "REMERA CERRO PISTARINI",
        "precio": 72700
    },
    "811122272": {
        "nombre": "SACO CHUBUT",
        "precio": 85200
    },
    "811122237": {
        "nombre": "REMERA LA ANGOSTURA",
        "precio": 37500
    },
    "811122238": {
        "nombre": "REMERA LOS ANTIGUOS",
        "precio": 37500
    },
    "811122239": {
        "nombre": "POLERA GAIMAN",
        "precio": 38000
    },
    "811122240": {
        "nombre": "REMERON EL MAITEN",
        "precio": 33600
    },
    "811122241": {
        "nombre": "REMERON CERRO ESCORIAL",
        "precio": 56700
    },
    "811122242": {
        "nombre": "MEDIA POLERA SOCOMPA",
        "precio": 42000
    },
    "811122243": {
        "nombre": "REMERON CERRO GALAN",
        "precio": 43700
    },
    "811122244": {
        "nombre": "POLO TRES CRUCES",
        "precio": 51600
    },
    "811122246": {
        "nombre": "BUZO LAGO ESPEJO",
        "precio": 65500
    },
    "811122071": {
        "nombre": "REMERON PONCHO",
        "precio": 2990
    },
    "811122072": {
        "nombre": "MUSCULOSA CAPILLA CON CAPA SUPERPUESTA",
        "precio": 2500
    },
    "811122073": {
        "nombre": "REMERA JESUS MARIA ESCOTE V CON BOTONES",
        "precio": 1720
    },
    "811122074": {
        "nombre": "REMERA NACIONAL ESCOTE V DOBLE",
        "precio": 1620
    },
    "811122134": {
        "nombre": "REMERA RIO GRANDE",
        "precio": 26000
    },
    "811122135": {
        "nombre": "REMERA RIO PILCOMAYO",
        "precio": 32900
    },
    "811122103": {
        "nombre": "MUSCULOSA IRUYAV22",
        "precio": 6960
    },
    "811122105": {
        "nombre": "CAMISA ESCALADA COMBINADA",
        "precio": 6990
    },
    "811122107": {
        "nombre": "VESTIDO AVELLANEDA LARGO CON CARTERA",
        "precio": 75000
    },
    "811122108": {
        "nombre": "CAMISON SUEÑOS",
        "precio": 8500
    },
    "811122109": {
        "nombre": "REMERON CALAMAV22",
        "precio": 6960
    },
    "811122213": {
        "nombre": "MUSCULOSA LANIN",
        "precio": 35500
    },
    "811122247": {
        "nombre": "CHALECO LAGO VERDE",
        "precio": 35800
    },
    "811122215": {
        "nombre": "REMERA RECLUS",
        "precio": 26700
    },
    "811122214": {
        "nombre": "MUSCULOSA FITZ ROY",
        "precio": 37900
    },
    "811122216": {
        "nombre": "REMERA LAS TOTORAS",
        "precio": 32200
    },
    "811122217": {
        "nombre": "MUSCULOSA CERRO TORRE",
        "precio": 30900
    },
    "811122218": {
        "nombre": "REMERA INCAHUASI",
        "precio": 24300
    },
    "811122219": {
        "nombre": "MUSCULOSA CATEDRAL",
        "precio": 38700
    },
    "811122220": {
        "nombre": "REMERA TRONADOR",
        "precio": 42900
    },
    "811122046": {
        "nombre": "REMERA BASICA ESC RED. M.L.",
        "precio": 32200
    },
    "811122047": {
        "nombre": "REMERA BASICA ESCOTE REDONDO",
        "precio": 32000
    },
    "811122049": {
        "nombre": "REMERA BASICA ESCOTE EN V",
        "precio": 33500
    },
    "811122050": {
        "nombre": "REMERA LA CAROLINA",
        "precio": 6900
    },
    "811108050": {
        "nombre": "POLAR UBAJAY",
        "precio": 3340
    },
    "811118001": {
        "nombre": "CAMPERA LA CAMILA",
        "precio": 8430
    },
    "811118003": {
        "nombre": "CAMPERA ORAN",
        "precio": 87500
    },
    "811118004": {
        "nombre": "SACON TILCARA",
        "precio": 80000
    },
    "811118005": {
        "nombre": "CAMPERA PALMAR CUELLO ALTO",
        "precio": 3990
    },
    "811118006": {
        "nombre": "CAMPERA PALMAR",
        "precio": 54600
    },
    "811118007": {
        "nombre": "SACO IBICUY I22",
        "precio": 47760
    },
    "811118008": {
        "nombre": "BUZO RIO SAMBOROMBON",
        "precio": 27120
    },
    "811122003": {
        "nombre": "REMERA LAGO",
        "precio": 270
    },
    "811122056": {
        "nombre": "MUSCULOSA CAFAYATE",
        "precio": 1250
    },
    "811122057": {
        "nombre": "REMERA PUERTO IGUAZU",
        "precio": 1630
    },
    "811122058": {
        "nombre": "REMERON VILLA TRAFUL",
        "precio": 43600
    },
    "811122059": {
        "nombre": "REMERON QUILA QUINA",
        "precio": 2500
    },
    "811122065": {
        "nombre": "REMERA TUCLAME",
        "precio": 21500
    },
    "811122066": {
        "nombre": "REMERA PASO VIEJO",
        "precio": 1730
    },
    "811122092": {
        "nombre": "REMERA PETUNIA",
        "precio": 41000
    },
    "811122093": {
        "nombre": "REMERA ROSA DE RIO",
        "precio": 42500
    },
    "811122094": {
        "nombre": "MUSCULOSA GALVEZ AMPLIA ESCOTE V",
        "precio": 32900
    },
    "811122095": {
        "nombre": "MUSCULOSA VEDIAV22",
        "precio": 3150
    },
    "811122096": {
        "nombre": "REMERON FLORENTINOV22",
        "precio": 6690
    },
    "842106016": {
        "nombre": "CUELLO POLAR PAMPERO",
        "precio": 13500
    },
    "811122097": {
        "nombre": "REMERON ABASTO",
        "precio": 9990
    },
    "813106077": {
        "nombre": "CAMPERA JACARANDÁ",
        "precio": 123000
    },
    "813106078": {
        "nombre": "CHALECO JAZMIN",
        "precio": 98000
    },
    "813106079": {
        "nombre": "CAMPERA GLICINA",
        "precio": 135000
    },
    "812514000": {
        "nombre": "PANTALÓN POTRERILLOS",
        "precio": 70000
    },
    "812514001": {
        "nombre": "SHORT MIRAFLORES",
        "precio": 8900
    },
    "812514002": {
        "nombre": "PANTALÓN CUYAYA ANCHO",
        "precio": 11900
    },
    "812520000": {
        "nombre": "PANTALÓN LA REFORMA",
        "precio": 2160
    },
    "812520001": {
        "nombre": "PANTALÓN LA SORTIJA",
        "precio": 1110
    },
    "812501000": {
        "nombre": "PANTALÓN RUSTICO",
        "precio": 650
    },
    "812501001": {
        "nombre": "BUZO ACEBO M CON CAPUCHA OVERSIZED",
        "precio": 800
    },
    "812505000": {
        "nombre": "PANTALÓN MOLLE",
        "precio": 69000
    },
    "812553000": {
        "nombre": "PANTALÓN CORONILLO JOGGING CON PUÑO",
        "precio": 56200
    },
    "812522210": {
        "nombre": "PANTALÓN LAGO ARGENTINO",
        "precio": 48900
    },
    "812106057": {
        "nombre": "PANTALÓN PLOTTIER",
        "precio": 14400
    },
    "812537000": {
        "nombre": "PANTALÓN GAVIOTAS",
        "precio": 42300
    },
    "812537001": {
        "nombre": "PANTALÓN CEIBO",
        "precio": 66000
    },
    "813106010": {
        "nombre": "BUZO M. C/V MICROPOLAR",
        "precio": 2100
    },
    "812147000": {
        "nombre": "PANTALÓN CRUZ DEL EJE",
        "precio": 3340
    },
    "812147001": {
        "nombre": "PANTALÓN RIO ARRECIFES",
        "precio": 25920
    },
    "812166000": {
        "nombre": "PANTALÓN TALAMPAYA",
        "precio": 11990
    },
    "812166001": {
        "nombre": "FALDA LAS CUEVAS",
        "precio": 2990
    },
    "812166005": {
        "nombre": "PANTALÓN ESQUINAS BOLSILLOS APLICADOS",
        "precio": 14280
    },
    "812166006": {
        "nombre": "SHORT PELLEGRINI",
        "precio": 18000
    },
    "812167001": {
        "nombre": "SHORT M. RIBB",
        "precio": 295
    },
    "812139013": {
        "nombre": "PANTALÓN MENDOZA",
        "precio": 66000
    },
    "812139012": {
        "nombre": "PANTALÓN NEUQUEN",
        "precio": 79200
    },
    "812139014": {
        "nombre": "SHORT PAMPEANO",
        "precio": 50500
    },
    "812139015": {
        "nombre": "PANTALÓN VIRA VIRA",
        "precio": 75000
    },
    "812139016": {
        "nombre": "PANTALÓN NEUQUEN",
        "precio": 68500
    },
    "812139017": {
        "nombre": "PANTALÓN PENINSULA VALDEZ",
        "precio": 74000
    },
    "812122205": {
        "nombre": "ENTERITO CERRO CARACOLES",
        "precio": 40900
    },
    "812139000": {
        "nombre": "SHORT VILLAGUAY",
        "precio": 16500
    },
    "812139001": {
        "nombre": "PANTALÓN LA MADRID AMPLIO CON VIVO",
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
        "precio": 45000
    },
    "811140054": {
        "nombre": "REMERA LEONCITO",
        "precio": 31700
    },
    "811140055": {
        "nombre": "REMERA AZUCENA",
        "precio": 33000
    },
<<<<<<< HEAD
    "811140056": {
        "nombre": "MUSCULOSA MAGNOLIAS",
        "precio": 30000
    },
    "811140057": {
        "nombre": "MUSCULOSA GARDENIA",
        "precio": 33000
    },
    "811140058": {
        "nombre": "REMERA ALHELÍ",
        "precio": 37000
    },
    "811140060": {
        "nombre": "REMERA FLORA NACIONAL",
        "precio": 36000
    },
    "811140061": {
        "nombre": "REMERA DIENTE DE LEON",
        "precio": 36000
=======
    "812139004": {
        "nombre": "PANTALÓN ESQUINA I22",
        "precio": 16990
    },
    "812139005": {
        "nombre": "PANTALÓN CORTO PERICO",
        "precio": 10680
    },
    "812139006": {
        "nombre": "BABUCHA PUERTO IGUAZU",
        "precio": 12720
    },
    "812139007": {
        "nombre": "FALDA PEÑAS BLANCAS",
        "precio": 12240
    },
    "812139008": {
        "nombre": "SHORT PUCARA",
        "precio": 21500
    },
    "812139009": {
        "nombre": "PANTALÓN RIO SALADO",
        "precio": 20880
    },
    "812106060": {
        "nombre": "PANTALÓN RIO CHICO",
        "precio": 21120
    },
    "812106025": {
        "nombre": "PANTALÓN BOGADO LARGO CROP",
        "precio": 18900
    },
    "812106075": {
        "nombre": "PANTALÓN MERCEDARIO",
        "precio": 56600
    },
    "812106077": {
        "nombre": "PANTALÓN VELADERO",
        "precio": 41900
    },
    "812118000": {
        "nombre": "JOGGING LA VIÑA",
        "precio": 1450
    },
    "812118001": {
        "nombre": "PANTALÓN SALTA",
        "precio": 63000
    },
    "812118002": {
        "nombre": "PANTALÓN ORO VERDE CARGO",
        "precio": 43900
    },
    "812118003": {
        "nombre": "PANTALÓN DIAMANTE RECTO",
        "precio": 46800
    },
    "812106023": {
        "nombre": "PANTALÓN SALVADOR- AMPLIO CON BOLSILLOS",
        "precio": 4060
    },
    "812106047": {
        "nombre": "PANTALÓN FLAMENCO",
        "precio": 8390
    },
    "812106086": {
        "nombre": "PANTALÓN JAZMIN AZUL",
        "precio": 63000
    },
    "812122206": {
        "nombre": "SHORT VENTISQUERO",
        "precio": 35000
    },
    "812122209": {
        "nombre": "PANTALÓN LAGO FAGNANO",
        "precio": 46200
    },
    "811532000": {
        "nombre": "REMERA AMAPOLA M M/C C/O",
        "precio": 350
    },
    "811532002": {
        "nombre": "REMERA CEREZO M ESC.REDONDO M.L.",
        "precio": 575
    },
    "811517000": {
        "nombre": "BUZO RIO SENGUER",
        "precio": 54400
    },
    "811533008": {
        "nombre": "REMERA CERRO OTTO",
        "precio": 28990
    },
    "811533009": {
        "nombre": "REMERA TUPUNGATO",
        "precio": 29990
    },
    "811533010": {
        "nombre": "REMERA LOS PATOS",
        "precio": 25400
    },
    "811536001": {
        "nombre": "BUZO CERRO LOPEZ",
        "precio": 84700
    },
    "811536002": {
        "nombre": "PONCHO CERRO VENTANA",
        "precio": 53700
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "811140062": {
        "nombre": "REMERA FLORES",
        "precio": 36000
    },
    "811140063": {
        "nombre": "REMERA NARCISO",
        "precio": 37000
    },
    "811140065": {
        "nombre": "PEMERA PUERTO PIRÁMIDES",
        "precio": 46500
    },
<<<<<<< HEAD
    "811140066": {
        "nombre": "VESTIDO IRUPE",
        "precio": 69500
    },
    "811141000": {
        "nombre": "BUZO MICROPOLAR ESC V LA RINCONADA",
        "precio": 41500
    },
    "811141001": {
        "nombre": "CAMPERA POLAR LA PAZ",
        "precio": 76000
    },
    "811141002": {
        "nombre": "BUZO MUITU",
        "precio": 53000
    },
    "811166005": {
        "nombre": "RMERA LAS TUNAS",
=======
    "811537001": {
        "nombre": "BUZO TARTAGAL I22",
        "precio": 38960
    },
    "811537002": {
        "nombre": "BUZO AGUAPE",
        "precio": 54000
    },
    "811544000": {
        "nombre": "CAMISA CRUZ SIN MANGAS",
        "precio": 2320
    },
    "811544001": {
        "nombre": "REMERA PATAGONES MANGA CAIDA",
        "precio": 2590
    },
    "811544002": {
        "nombre": "REMERA DORREGO CON PUNTILLA",
        "precio": 2580
    },
    "811544003": {
        "nombre": "REMERA FORTIN CON BOLSILLO",
        "precio": 1790
    },
    "811544004": {
        "nombre": "REMERA ROSALES RANGLAN CON VUELO",
        "precio": 1730
    },
    "811544005": {
        "nombre": "REMERA PUNTA ALTA CON VOLADO Y CUELLO TEJIDO",
        "precio": 1880
    },
    "811544110": {
        "nombre": "VESTIDO TUMBAYA LARGO CON NUDO",
        "precio": 65000
    },
    "811547001": {
        "nombre": "REMERA POLO M. M/C PIQUE",
        "precio": 600
    },
    "811547002": {
        "nombre": "REMERA BETULA M C/O AMPLIO M. L.",
        "precio": 420
    },
    "811547003": {
        "nombre": "POLO BASICA AURELIA",
        "precio": 620
    },
    "811553000": {
        "nombre": "CAMPERA SALVIA",
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
        "precio": 2350
    },
    "811166006": {
        "nombre": "REMERA SANTA ANITA",
        "precio": 760
    },
<<<<<<< HEAD
    "811166007": {
        "nombre": "REMERA C/CUELLO M.L. LA ANGELITA",
        "precio": 1990
=======
    "811537000": {
        "nombre": "BUZO TERMAS AMPLIO PLUSH",
        "precio": 6890
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "811166008": {
        "nombre": "REMERA M.L. LA ARBOLEDA",
        "precio": 10000
    },
    "811166009": {
        "nombre": "REMERA M.L. LA ARMONIA",
        "precio": 1990
    },
    "811166011": {
        "nombre": "REMERA MAO CON CARTERA LA DORITA",
        "precio": 2200
    },
    "811166012": {
        "nombre": "REMERA CON TIRAS LA GLORIA",
        "precio": 860
    },
<<<<<<< HEAD
    "811147001": {
        "nombre": "MUSCULOSA JUNCO CON DETALLES CINTA CUELLO",
        "precio": 380
    },
    "811147002": {
        "nombre": "REMERA MATACOS",
        "precio": 2400
=======
    "811520126": {
        "nombre": "REMERA CERRO CHUSCA",
        "precio": 30000
    },
    "811525009": {
        "nombre": "POLO BASICA LA CALETA",
        "precio": 8790
    },
    "811525010": {
        "nombre": "POLO NATIVA SIN MANGAS",
        "precio": 7990
    },
    "811525011": {
        "nombre": "MUSCULOSA CAIMANCITO EVASÉ",
        "precio": 8500
    },
    "811521000": {
        "nombre": "MUSCULOSA VEDIA ESCOTE REDONDO",
        "precio": 8900
    },
    "811521001": {
        "nombre": "REMERA PUERTO IGUAZU II",
        "precio": 2500
    },
    "811521002": {
        "nombre": "REMERON FLORENTINO ESCOTE PROFUNDO",
        "precio": 3390
    },
    "811520127": {
        "nombre": "REMERA CERRO TUZGLE",
        "precio": 28700
    },
    "811525003": {
        "nombre": "REMERA POLO NATIVA",
        "precio": 63000
    },
    "811525004": {
        "nombre": "MUSCULOSA CURUPÍ ESCOTE CUADRADO",
        "precio": 4290
    },
    "811525005": {
        "nombre": "MUSCULOSA ÑANDUBAY ESCOTE C/VIVOS ANCHOS",
        "precio": 4690
    },
    "811520000": {
        "nombre": "REMERA FRESNO M MANGA LARGA VANISE",
        "precio": 440
    },
    "811520002": {
        "nombre": "REMERA NACAR",
        "precio": 6900
    },
    "811520005": {
        "nombre": "REMERA LA CONSTANCIA",
        "precio": 3990
    },
    "811520006": {
        "nombre": "REMERA LA DELFINA",
        "precio": 6900
    },
    "811520007": {
        "nombre": "REMERA SUBLIMADA LA EMILIA",
        "precio": 1310
    },
    "811520008": {
        "nombre": "REMERA LA LUISA",
        "precio": 999
    },
    "811520009": {
        "nombre": "REMERA LA SOFIA",
        "precio": 2500
    },
    "811520010": {
        "nombre": "REMERA LA TRINIDAD",
        "precio": 950
    },
    "811520011": {
        "nombre": "REMERA LA MARUJA",
        "precio": 720
    },
    "811520012": {
        "nombre": "MEDIO PONCHO LA CORTADERA",
        "precio": 3900
    },
    "811520013": {
        "nombre": "REMERA CALEUFÚ",
        "precio": 1250
    },
    "811520014": {
        "nombre": "REMERON PEÑAS BLANCAS",
        "precio": 1650
    },
    "811522245": {
        "nombre": "POLERON LAGUNA AZUL",
        "precio": 54900
    },
    "811522248": {
        "nombre": "BUZO LAGUNA DE LOS TRES",
        "precio": 47800
    },
    "811178001": {
        "nombre": "REMERON MAQUI VOLADO EN MANGAS",
        "precio": 415
    },
    "811178002": {
        "nombre": "REMERA BEGONIA MANGA RANGLAN CON NUDO",
        "precio": 1450
    },
    "811178003": {
        "nombre": "REMERA CORTADERA SIN MANGAS LARGA CON TAJO",
        "precio": 1310
    },
    "811178004": {
        "nombre": "MUSCULOSA ORQUIDEA ESC, V EN ESPALDA",
        "precio": 380
    },
    "811501015": {
        "nombre": "REMERA BASICA ESC RED. M.L.",
        "precio": 1800
    },
    "811501016": {
        "nombre": "REMERA BASICA ESC RED. M.C.",
        "precio": 550
    },
    "811501017": {
        "nombre": "REMERA BASICA ESC. V M.L.",
        "precio": 1800
    },
    "811501018": {
        "nombre": "REMERA BASICA ESC. V M.C.",
        "precio": 795
    },
    "811501019": {
        "nombre": "MUSCULOSA LA CUMBRECITA",
        "precio": 4990
    },
    "811501020": {
        "nombre": "REMERA RIO TEUCO",
        "precio": 42700
    },
    "811508005": {
        "nombre": "REMERA BEGONIA",
        "precio": 40000
    },
    "811508006": {
        "nombre": "REMERA HORTENSIA",
        "precio": 40000
    },
    "811508007": {
        "nombre": "REMERA CAMPANILLAS",
        "precio": 42500
    },
    "811508008": {
        "nombre": "REMERA CRISANTEMO",
        "precio": 58500
    },
    "811508009": {
        "nombre": "POLO TREBOL ROJO",
        "precio": 49000
    },
    "811508010": {
        "nombre": "VESTIDO SIERRAS BAYAS",
        "precio": 57000
    },
    "811507000": {
        "nombre": "BUZA PEPERINA",
        "precio": 85000
    },
    "811514108": {
        "nombre": "POLO OVERSIZE",
        "precio": 1890
    },
    "811514109": {
        "nombre": "REMERON CALAMA MANGA 3/4",
        "precio": 2490
    },
    "811501005": {
        "nombre": "CAMPERA  PARANA CANGURO C/CAPUCHA M",
        "precio": 900
    },
    "811501009": {
        "nombre": "REMERA PETUNIA M.C CUELLO REDONDO EVASE",
        "precio": 1630
    },
    "811501010": {
        "nombre": "REMERA ROSA DE RIO M.C CUELLO V EVASE",
        "precio": 530
    },
    "811501011": {
        "nombre": "CAMPERA SALVIA CON CAPUCHA",
        "precio": 18900
    },
    "811514104": {
        "nombre": "CAMPERA VILLAVICENCIO",
        "precio": 96000
    },
    "811514105": {
        "nombre": "BUZO ACONQUIJA",
        "precio": 16560
    },
    "811505002": {
        "nombre": "BUZO LAGO ROCA",
        "precio": 64400
    },
    "811505003": {
        "nombre": "CAMPERON RIO CARCARAÑA",
        "precio": 81400
    },
    "811505004": {
        "nombre": "BUZO QUILIMBAI",
        "precio": 74000
    },
    "811506000": {
        "nombre": "REMERA ALMENDRO M C/V AMPLIO",
        "precio": 440
    },
    "811506001": {
        "nombre": "REMERA SUSPIROS CUELLO PROFUNDO MGA.3/4",
        "precio": 425
    },
    "811506002": {
        "nombre": "REMERA CURUPI M.L.",
        "precio": 4500
    },
    "811506003": {
        "nombre": "REMERA SANTA ELENA MGA 3/4",
        "precio": 1990
    },
    "811506005": {
        "nombre": "REMERA CON VOLADOS SANTA ROSA",
        "precio": 1990
    },
    "811506007": {
        "nombre": "REMERA ESC V C/TIRA LA TORERA",
        "precio": 540
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "811168002": {
        "nombre": "REMERA VIALE- CON PUNTILLA EN LA MANGA",
        "precio": 9500
    },
    "811168003": {
        "nombre": "REMERA PUIGARI-  ESCOTE V CON PUNTILLA",
        "precio": 9900
    },
    "811168004": {
        "nombre": "REMERA JESUS MARÍAV22",
        "precio": 6990
    },
    "811168005": {
        "nombre": "MUSCULOSA ALBERDI LARGA TIPO TUNICA",
        "precio": 9900
    },
    "811168006": {
        "nombre": "ENTERITO OROÑO",
        "precio": 13490
    },
    "811166001": {
        "nombre": "REMERA M. MANGA C/BOTON",
        "precio": 1485
    },
    "811166002": {
        "nombre": "REMERA PARANACITO",
        "precio": 1450
    },
    "811166003": {
        "nombre": "REMERA ROSARIO",
        "precio": 2500
    },
    "811166004": {
        "nombre": "MUSCULOSA MARIA LUISA",
        "precio": 1100
    },
    "811168007": {
        "nombre": "REMERA ESTEROS",
        "precio": 36600
    },
    "811168009": {
        "nombre": "REMERA ALEGRE",
        "precio": 8860
    },
    "811147001": {
        "nombre": "MUSCULOSA JUNCO CON DETALLES CINTA CUELLO",
        "precio": 380
    },
    "811147002": {
        "nombre": "REMERA MATACOS",
        "precio": 2400
    },
    "811151001": {
        "nombre": "BUZO ESC. REDONDO CORRENTOSO SIN CAPUCHA",
        "precio": 530
    },
    "811147006": {
        "nombre": "MUSCULOSA GUALEGUAY",
        "precio": 660
    },
<<<<<<< HEAD
    "811147007": {
        "nombre": "REMERA MACIA",
        "precio": 530
    },
    "811147008": {
        "nombre": "REMERA ALUMINÉ",
        "precio": 5900
=======
    "811166002": {
        "nombre": "REMERA PARANACITO",
        "precio": 1450
    },
    "811166003": {
        "nombre": "REMERA ROSARIO",
        "precio": 2500
    },
    "811166004": {
        "nombre": "MUSCULOSA MARIA LUISA",
        "precio": 1100
    },
    "811166005": {
        "nombre": "RMERA LAS TUNAS",
        "precio": 2350
    },
    "811166006": {
        "nombre": "REMERA SANTA ANITA",
        "precio": 760
    },
    "811166007": {
        "nombre": "REMERA C/CUELLO M.L. LA ANGELITA",
        "precio": 1990
    },
    "811166008": {
        "nombre": "REMERA M.L. LA ARBOLEDA",
        "precio": 10000
    },
    "811166009": {
        "nombre": "REMERA M.L. LA ARMONIA",
        "precio": 1990
    },
    "811166011": {
        "nombre": "REMERA MAO CON CARTERA LA DORITA",
        "precio": 2200
    },
    "811166012": {
        "nombre": "REMERA CON TIRAS LA GLORIA",
        "precio": 860
    },
    "811166070": {
        "nombre": "REMERA PUERTO PIRAMIDES",
        "precio": 46600
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "811147009": {
        "nombre": "REMERA IRUYA",
        "precio": 3150
    },
    "811147014": {
        "nombre": "REMERA FELICIANO - MEDIA POLERA AMPLIA",
        "precio": 3270
    },
    "811147015": {
        "nombre": "REMERON RIO BLANCO",
        "precio": 15360
    },
    "811147016": {
        "nombre": "POLERON RIO COLLON CURA",
        "precio": 21120
    },
    "811147017": {
        "nombre": "MEDIA POLERA RIO CALEUFU",
        "precio": 20640
    },
    "811140044": {
        "nombre": "REMERA PONTEVEDRA",
        "precio": 8180
    },
    "811140045": {
        "nombre": "REMERON PALMIRA",
        "precio": 31800
    },
    "811140048": {
        "nombre": "REMERON PAREDES",
        "precio": 13900
    },
    "811140049": {
        "nombre": "REMERA PIEDRA BLANCA",
        "precio": 7830
    },
    "811168012": {
        "nombre": "REMERA PIEDRAS BAYAS",
        "precio": 9720
    },
    "811168013": {
        "nombre": "REMERA RIO DESEADO",
        "precio": 13500
    },
    "811168015": {
        "nombre": "REMERA RIO COLORADO",
        "precio": 17520
    },
    "811168017": {
        "nombre": "REMERA SALINAS GRANDES",
        "precio": 35500
    },
    "811168018": {
        "nombre": "REMERA LAGUNA IBERA",
        "precio": 29990
    },
    "811168019": {
        "nombre": "REMERON BARITU",
        "precio": 29990
    },
    "811168020": {
        "nombre": "REMERA EL NOGALAR",
        "precio": 33600
    },
    "811168021": {
        "nombre": "REMERA ARRAYANES",
        "precio": 43700
    },
    "811168022": {
        "nombre": "ENTERITO SANTA CRUZ",
        "precio": 63800
    },
    "811168023": {
        "nombre": "REMERA VERBENA",
        "precio": 52000
    },
    "811168024": {
        "nombre": "REMERA AMANCAY",
        "precio": 39990
    },
    "811168025": {
        "nombre": "REMERA CARAGUATA",
        "precio": 38000
    },
    "811168026": {
        "nombre": "REMERA CATEDRAL",
        "precio": 39000
    },
    "811168027": {
        "nombre": "VESTIDO AGUAS VERDES",
        "precio": 55500
    },
    "811168028": {
        "nombre": "ENTERITO CERRO OTTO",
        "precio": 77000
    },
    "811166018": {
        "nombre": "REMERON PIEDRAS BAYAS",
        "precio": 24500
    },
    "811166019": {
        "nombre": "REMERA SECLANTAS",
        "precio": 1850
    },
    "811166020": {
        "nombre": "REMERA ANDALGALÁ",
        "precio": 1850
    },
    "811166021": {
        "nombre": "VESTIDO CANDELARIA",
        "precio": 25000
    },
    "811166022": {
        "nombre": "REMERA TOLHUIN",
        "precio": 6900
    },
    "811140046": {
        "nombre": "REMERA PEÑALVA",
        "precio": 6990
    },
    "811140047": {
        "nombre": "REMERA PARAISO",
        "precio": 25800
    },
    "811166030": {
        "nombre": "REMERA BASICA ML VISCOSA ESCOTE REDONDO",
        "precio": 32000
    },
    "811166031": {
        "nombre": "REMERA RIO GALLEGOS",
        "precio": 8600
    },
    "811166033": {
        "nombre": "REMERA CERREZUELA",
        "precio": 3030
    },
    "811166034": {
        "nombre": "REMERA ESPERANZA",
        "precio": 10500
    },
    "811166036": {
        "nombre": "REMERA GENERAL PICO",
        "precio": 12840
    },
    "811166035": {
        "nombre": "REMERA SOTO",
        "precio": 8900
    },
    "811166037": {
        "nombre": "REMERA BASICA ML VISCOSA ESCOTE V",
        "precio": 33000
    },
    "811166038": {
        "nombre": "REMERA CONCORDIA - PLANO CON CARTERA",
        "precio": 18000
    },
    "811166039": {
        "nombre": "REMERA DORREGO MANGA LARGA",
        "precio": 11900
    },
    "811166040": {
        "nombre": "REMERA  FORTIN MANGA LARGA",
        "precio": 2890
    },
    "811166041": {
        "nombre": "REMERA ELENA - ESCOTE V AMPLIA",
        "precio": 4990
    },
    "811166042": {
        "nombre": "REMERA HERNANDARIAS - MANGA 3/4 CON TEJ.",
        "precio": 14500
    },
    "811166043": {
        "nombre": "REMERA LEYENDA MANGA LARGA",
        "precio": 14000
    },
    "811166044": {
        "nombre": "REMERA LAS HERAS CON PUNTILLA",
        "precio": 4990
    },
    "811166045": {
        "nombre": "CAMISA CRUZV22",
        "precio": 6930
    },
    "811166048": {
        "nombre": "REMERON  FORTINV22",
        "precio": 9380
    },
    "811166049": {
        "nombre": "REMERA ROSALESV22",
        "precio": 5990
    },
    "811166050": {
        "nombre": "REMERA PUNTA ALTAV22",
        "precio": 6900
    },
    "811166051": {
        "nombre": "REMERA LEYENDA",
        "precio": 11500
    },
    "811166053": {
        "nombre": "MUSCULOSA ACUARIO CON VOLADOS",
        "precio": 38900
    },
    "811166055": {
        "nombre": "CONJUNTO CALILEGUAV22",
        "precio": 14900
    },
    "811166057": {
        "nombre": "REMERA MACA",
        "precio": 4230
    },
    "811166058": {
        "nombre": "REMERA GOLONDRINA",
        "precio": 7730
    },
    "811166059": {
        "nombre": "MUSCULOSA PEÑAFLOR",
        "precio": 34600
    },
    "811166061": {
        "nombre": "MUSCULOSA PIROVANO",
        "precio": 7990
    },
    "811166062": {
        "nombre": "REMERON PASO DEL REY",
        "precio": 8880
    },
    "811166063": {
        "nombre": "REMERON PAULA",
        "precio": 10560
    },
    "811166064": {
        "nombre": "REMERA RIO DIAMANTE",
        "precio": 14880
    },
<<<<<<< HEAD
    "111505003": {
        "nombre": "POLO PIQUE",
        "precio": 29500
=======
    "811140054": {
        "nombre": "REMERA LEONCITO",
        "precio": 31700
    },
    "811140055": {
        "nombre": "REMERA AZUCENA",
        "precio": 33000
    },
    "811140056": {
        "nombre": "MUSCULOSA MAGNOLIAS",
        "precio": 30000
    },
    "811140057": {
        "nombre": "MUSCULOSA GARDENIA",
        "precio": 33000
    },
    "811140058": {
        "nombre": "REMERA ALHELÍ",
        "precio": 37000
    },
    "811140060": {
        "nombre": "REMERA FLORA NACIONAL",
        "precio": 36000
    },
    "811140061": {
        "nombre": "REMERA DIENTE DE LEON",
        "precio": 36000
    },
    "811140062": {
        "nombre": "REMERA FLORES",
        "precio": 36000
    },
    "811140063": {
        "nombre": "REMERA NARCISO",
        "precio": 37000
    },
    "811140065": {
        "nombre": "PEMERA PUERTO PIRÁMIDES",
        "precio": 46500
    },
    "811140066": {
        "nombre": "VESTIDO IRUPE",
        "precio": 69500
    },
    "811141000": {
        "nombre": "BUZO MICROPOLAR ESC V LA RINCONADA",
        "precio": 41500
    },
    "811141001": {
        "nombre": "CAMPERA POLAR LA PAZ",
        "precio": 76000
    },
    "811141002": {
        "nombre": "BUZO MUITU",
        "precio": 53000
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "811140044": {
        "nombre": "REMERA PONTEVEDRA",
        "precio": 8180
    },
    "811140045": {
        "nombre": "REMERON PALMIRA",
        "precio": 31800
    },
    "811140048": {
        "nombre": "REMERON PAREDES",
        "precio": 13900
    },
    "811140049": {
        "nombre": "REMERA PIEDRA BLANCA",
        "precio": 7830
    },
    "811139117": {
        "nombre": "BUZO RIO RECONQUISTA",
        "precio": 45900
    },
    "811147006": {
        "nombre": "MUSCULOSA GUALEGUAY",
        "precio": 660
    },
    "811147007": {
        "nombre": "REMERA MACIA",
        "precio": 530
    },
    "811147008": {
        "nombre": "REMERA ALUMINÉ",
        "precio": 5900
    },
    "811140046": {
        "nombre": "REMERA PEÑALVA",
        "precio": 6990
    },
    "811140047": {
        "nombre": "REMERA PARAISO",
        "precio": 25800
    },
    "811147015": {
        "nombre": "REMERON RIO BLANCO",
        "precio": 15360
    },
    "811147016": {
        "nombre": "POLERON RIO COLLON CURA",
        "precio": 21120
    },
    "811147017": {
        "nombre": "MEDIA POLERA RIO CALEUFU",
        "precio": 20640
    },
    "811147021": {
        "nombre": "MUSCULOSA BARRANQUERAS",
        "precio": 37500
    },
    "811147009": {
        "nombre": "REMERA IRUYA",
        "precio": 3150
    },
    "811147014": {
        "nombre": "REMERA FELICIANO - MEDIA POLERA AMPLIA",
        "precio": 3270
    },
    "121146012": {
        "nombre": "BORCEGUI LEÑADOR",
        "precio": 176000
    },
    "121154001": {
        "nombre": "ZAPATO MACHI",
        "precio": 117500
    },
    "121146008": {
        "nombre": "BOTIN ALENKE",
        "precio": 149500
    },
    "121146011": {
        "nombre": "BORCEGUI LEÑADOR",
        "precio": 177000
    },
    "321173000": {
        "nombre": "ZAPATILLA YENU",
        "precio": 91000
    },
    "U00173500": {
        "nombre": "CORDONES CLASICOS 120cm",
        "precio": 3500
    },
    "U00173501": {
        "nombre": "CORDON REFORZADOS FANTASÍA 120cm",
        "precio": 4500
    },
    "U00173502": {
        "nombre": "CORDONES REFORZADOS REFLEX 120cm",
        "precio": 6000
    },
    "324106000": {
        "nombre": "BOTA TERRA TREKKING",
        "precio": 216500
    },
    "324106001": {
        "nombre": "BOTA HUELLA TREKKING",
        "precio": 216500
    },
    "724106000": {
        "nombre": "BOTA HUELLA TREKKING",
        "precio": 216500
    },
    "121131111": {
        "nombre": "BOTA PETROLERA",
        "precio": 170000
    },
    "121136010": {
        "nombre": "BOTIN FRANCES C/P",
        "precio": 145000
    },
    "121134004": {
        "nombre": "BOTIN HUEPIL",
        "precio": 81000
    },
    "U23136000": {
        "nombre": "BOTIN GUNEY",
        "precio": 73500
    },
    "U21131000": {
        "nombre": "BOTIN NAHUEN",
        "precio": 110000
    },
    "123131002": {
        "nombre": "BOTA PETROLERA C/P",
        "precio": 170000
    },
    "U21131001": {
        "nombre": "BORCEGUÍ NAHUEN",
        "precio": 109000
    },
    "U21131002": {
        "nombre": "BORCEGUÍ NAHUEN T",
        "precio": 113000
    },
    "123134023": {
        "nombre": "BOTIN CUYEN",
        "precio": 85000
    },
    "123134026": {
        "nombre": "ZAPATO CUYEN PA",
        "precio": 83500
    },
    "923134000": {
        "nombre": "ZAPATILLA MATI CON CORDON",
        "precio": 26600
    },
    "923134001": {
        "nombre": "ZAPATILLA MATI CON ABROJO",
        "precio": 38500
    },
    "923173000": {
        "nombre": "OJOTA RENO",
        "precio": 16000
    },
    "923519001": {
        "nombre": "SANDALIA VALEN UNISEX",
        "precio": 29000
    },
    "924101000": {
        "nombre": "ZAPATILLA FABI FANT.H.GAB.",
        "precio": 1320
    },
    "924105000": {
        "nombre": "ZAPATILLA FABI BASICA CANVAS",
        "precio": 1320
    },
    "924105003": {
        "nombre": "LAU- ZAPATILLA ACORDONADA PANAMA",
        "precio": 27700
    },
    "924105005": {
        "nombre": "LAU-  ZAPATILLA ACORDONADA LUNARES",
        "precio": 1280
    },
    "924105008": {
        "nombre": "ELI-  NAUTICO ESTAMPADO PRINT",
        "precio": 1170
    },
    "924105009": {
        "nombre": "ZAPATILLA FERCHU FANTASIA NIÑO CORDON",
        "precio": 1970
    },
    "924105010": {
        "nombre": "NAUTICO MARIAN CORDON NIÑO FANTASIA",
        "precio": 1760
    },
    "924105011": {
        "nombre": "BOTA JOSE CORDON NIÑO FANTASIA",
        "precio": 2260
    },
    "924105013": {
        "nombre": "ZAPATILLA NICO ABROJO NIÑO BUMPER FANTASIA",
        "precio": 5940
    },
    "924105014": {
        "nombre": "ZAPATILLA AGUS GLITTER",
        "precio": 2200
    },
    "924105019": {
        "nombre": "ZAPATIILLA IVI CAMUFLADO AZUL",
        "precio": 29900
    },
    "924106000": {
        "nombre": "ZAPATILLA TORI",
        "precio": 12210
    },
    "924106001": {
        "nombre": "ZAPATILLA ANITA",
        "precio": 37900
    },
    "924106002": {
        "nombre": "ZAPATILLA RAFA",
        "precio": 38700
    },
    "924106003": {
        "nombre": "ZAPATILLA RIO",
        "precio": 33000
    },
    "924106004": {
        "nombre": "SANDALIA CRUZ",
        "precio": 47000
    },
    "924106005": {
        "nombre": "SANDALIA ADRI",
        "precio": 45000
    },
    "924106006": {
        "nombre": "SANDALIA LUCA",
        "precio": 25600
    },
    "924106007": {
        "nombre": "SANDALIA DELIA",
        "precio": 35000
    },
    "924106011": {
        "nombre": "ZAPATILLA MIEL",
        "precio": 37900
    },
    "924116000": {
        "nombre": "GUILLERMINA TATI S/PUNTERA CANVAS",
        "precio": 1280
    },
    "924116002": {
        "nombre": "ZAPATILLA PATO C/ABROJO FANTASIA H. CANV",
        "precio": 1350
    },
    "924116007": {
        "nombre": "TATI- GUILLERMINA LISA",
        "precio": 22500
    },
    "924116009": {
        "nombre": "BEL- ZAPATILLA SIN CORDON NIÑA",
        "precio": 1760
    },
    "924116010": {
        "nombre": "FLOR- ZAPATILLA CON ABROJO NIÑA",
        "precio": 595
    },
    "924116050": {
        "nombre": "ZAPATILLA LU",
        "precio": 31800
    },
    "924116051": {
        "nombre": "GUILLERMINA TATI ESTAMPADA",
        "precio": 8890
    },
    "922140000": {
        "nombre": "ZAPATILLA FERCHU ESTAMPADA",
        "precio": 1320
    },
    "922140001": {
        "nombre": "FERCHU-ZAPATILLA FANTASIA NIÑO CORDON",
        "precio": 30000
    },
    "922140002": {
        "nombre": "FERCHU-ZAPATILLA FANTASIA NIÑO CORDON",
        "precio": 1320
    },
    "921106000": {
        "nombre": "BOTA BASALÚ",
        "precio": 26600
    },
    "924119000": {
        "nombre": "BOTA JOSE",
        "precio": 40500
    },
    "924121000": {
        "nombre": "GABI - DEPORTIVO BÁSICO NIÑO",
        "precio": 1590
    },
    "924122001": {
        "nombre": "PATO - ZAPATILLA FANTASIA NIÑO ABROJO",
        "precio": 27700
    },
    "924122005": {
        "nombre": "PATO - ZAPATILLA FANTASIA NIÑA ABROJO",
        "precio": 1350
    },
    "924122012": {
        "nombre": "ZAPATILLA AGUS",
        "precio": 28600
    },
    "924122013": {
        "nombre": "ZAPATILLA LIS FANTASIA CAMUFLADO",
        "precio": 31900
    },
    "924122015": {
        "nombre": "ZAPATILLA ARI FANTASIA NEGRO",
        "precio": 29500
    },
    "924122016": {
        "nombre": "ZAPATILLA ARI FANTASIA MULTICOLOR",
        "precio": 2340
    },
    "924122017": {
        "nombre": "GUILLERMINA SOFI",
        "precio": 19400
    },
    "924122018": {
        "nombre": "GUILLERMINA AMPI",
        "precio": 1495
    },
    "924122019": {
        "nombre": "ZAPATILLA PAO",
        "precio": 28400
    },
    "924122021": {
        "nombre": "GUILERMINA SOFI ESTAMPADA",
        "precio": 4740
    },
    "924122022": {
        "nombre": "ZAPATILLA GERA",
        "precio": 32900
    },
    "924122023": {
        "nombre": "ZAPATILLA TOBI",
        "precio": 33300
    },
    "924136000": {
        "nombre": "BOTINETA DESCARNE MARI",
        "precio": 1790
    },
    "924138000": {
        "nombre": "ZAPATILLA FABI FANT.M.PIQUE",
        "precio": 1320
    },
    "924139000": {
        "nombre": "JOAQUI- ZAPATILLA ACORDONADA",
        "precio": 28400
    },
    "811166066": {
        "nombre": "CHALECO CARRANZA",
        "precio": 60500
    },
    "811166067": {
        "nombre": "RUANA LA CASETA",
        "precio": 113000
    },
    "811520128": {
        "nombre": "SWEATER COCHINOCA Bosa Combinado",
        "precio": 57300
    },
    "811514117": {
        "nombre": "CHALECO CARRANZA",
        "precio": 48400
    },
    "811166065": {
        "nombre": "REMERA DELFINA",
        "precio": 59000
    },
    "121131002": {
        "nombre": "BOTIN YAVU",
        "precio": 100000
    },
    "121131003": {
        "nombre": "ZAPATO YAVU",
        "precio": 98500
    },
    "121131010": {
        "nombre": "ZAPATILLA USHUA",
        "precio": 141000
    },
    "121136007": {
        "nombre": "ZAPATO RUKA",
        "precio": 70000
    },
    "121136008": {
        "nombre": "BOTIN RUKA",
        "precio": 73000
    },
    "121136009": {
        "nombre": "BOTIN LAUQUEN C/P ART.349",
        "precio": 67000
    },
    "121146003": {
        "nombre": "BOTIN KAU",
        "precio": 111000
    },
    "121146006": {
        "nombre": "ZAPATO KAU",
        "precio": 107000
    },
    "121146007": {
        "nombre": "BOTIN ALENKE",
        "precio": 149000
    },
    "121131004": {
        "nombre": "ZAPATO YAVU",
        "precio": 98000
    },
    "121131007": {
        "nombre": "ZAPATILLA WERKEN",
        "precio": 125500
    },
    "121131008": {
        "nombre": "ZAPATILLA WERKEN",
        "precio": 125500
    },
    "121131009": {
        "nombre": "ZAPATILLA USHUA",
        "precio": 142000
    },
    "U06173010": {
        "nombre": "Botella Island Blanca",
        "precio": 12000
    },
    "U06173016": {
        "nombre": "DESPOLVILLADOR",
        "precio": 5300
    },
    "U06173017": {
        "nombre": "JARRO BAYO",
        "precio": 23000
    },
    "U06173018": {
        "nombre": "BOTELLA WAI",
        "precio": 20000
    },
    "U06173019": {
        "nombre": "MATE C/ASA",
        "precio": 8000
    },
    "U06173020": {
        "nombre": "MOCHILA INNOVA",
        "precio": 30400
    },
    "U06173021": {
        "nombre": "SET HERRAMIENTAS",
        "precio": 24190
    },
    "U06173022": {
        "nombre": "TABLA DE BAMBOO CON SET",
        "precio": 48750
    },
    "U06173023": {
        "nombre": "SET DE CARTA LOS AMIGOS",
        "precio": 11100
    },
    "U06173024": {
        "nombre": "COOLER LUNCH",
        "precio": 37500
    },
    "U06173025": {
        "nombre": "COOLER CALIFORNIA",
        "precio": 38200
    },
    "U06173026": {
        "nombre": "COOLER AURORA",
        "precio": 70100
    },
    "U06173027": {
        "nombre": "COOLER DAKOTA",
        "precio": 14300
    },
    "U06173028": {
        "nombre": "BOETELLA ACERO INOXIDABLE ATUEL",
        "precio": 0
    },
    "U06173029": {
        "nombre": "COOLER LINE",
        "precio": 6900
    },
    "U06173032": {
        "nombre": "CUADERNO ECO 2",
        "precio": 2860
    },
    "U06173033": {
        "nombre": "CUADERNO JOURNAL",
        "precio": 8700
    },
    "U06173034": {
        "nombre": "PARAGUA TAHG134",
        "precio": 17000
    },
<<<<<<< HEAD
    "111138101": {
        "nombre": "CHOMBA PIQUE COMBINADA",
        "precio": 32000
=======
    "U06173040": {
        "nombre": "GORRO ACRYLIC",
        "precio": 3900
    },
    "U06173043": {
        "nombre": "GORRO FLOW",
        "precio": 15900
    },
    "U06173044": {
        "nombre": "GORRA ONE",
        "precio": 4600
    },
    "U06173045": {
        "nombre": "CUADERNO ECO 1 GRIS",
        "precio": 1890
    },
    "U06173046": {
        "nombre": "BOTELLA TOMS ALUMINIO",
        "precio": 20400
    },
    "411140153": {
        "nombre": "REMERA PASO DEL AGUILA",
        "precio": 8760
    },
    "411140154": {
        "nombre": "REMERA PUERTO DESEADO",
        "precio": 10800
    },
    "411140155": {
        "nombre": "REMERA PUERTO SAN JULIAN",
        "precio": 11760
    },
    "411140156": {
        "nombre": "POLO PUERTO BLEST",
        "precio": 9240
    },
    "411140157": {
        "nombre": "REMERA POLO PUJATO",
        "precio": 43300
    },
    "411140150": {
        "nombre": "REMERA PUERTO MANZANO",
        "precio": 11900
    },
    "411140151": {
        "nombre": "REMERA PICO TRUNCADO",
        "precio": 6940
    },
    "411140152": {
        "nombre": "REMERA PELICURA",
        "precio": 27900
    },
    "411140158": {
        "nombre": "POLO PORTEZUELO",
        "precio": 45600
    },
    "411140159": {
        "nombre": "REMERA POLO PLAYA BONITA",
        "precio": 43300
    },
    "411140161": {
        "nombre": "POLO PALERMO",
        "precio": 14880
    },
    "411140162": {
        "nombre": "POLO PERALTA",
        "precio": 13680
    },
    "411140163": {
        "nombre": "REMERA POLO PEÑALVA",
        "precio": 44400
    },
    "411140164": {
        "nombre": "REMERA NAHUEL HUAPI",
        "precio": 29900
    },
    "411140165": {
        "nombre": "REMERA LAGO TRAFUL",
        "precio": 23300
    },
    "411140166": {
        "nombre": "REMERA ALUMINE",
        "precio": 28600
    },
    "411140167": {
        "nombre": "REMERA LACAR",
        "precio": 17700
    },
    "411140168": {
        "nombre": "REMERA EPECUEN",
        "precio": 25600
    },
    "411140169": {
        "nombre": "REMERA MASCARDI",
        "precio": 10800
    },
    "411140170": {
        "nombre": "REMERA LAGO LOLOG",
        "precio": 11520
    },
    "411140171": {
        "nombre": "REMERA LAGO CHOLILA",
        "precio": 11280
    },
    "411140172": {
        "nombre": "POLO MC LAGO VIEDMA",
        "precio": 34600
    },
    "411140174": {
        "nombre": "POLO LAGO QUIROGA",
        "precio": 14400
    },
    "411140175": {
        "nombre": "POLO LAGO PAIMUN",
        "precio": 45000
    },
    "411140181": {
        "nombre": "REMERA SAN JUAN",
        "precio": 29300
    },
    "411140180": {
        "nombre": "REMERA CATAMARCA",
        "precio": 31200
    },
    "411140182": {
        "nombre": "REMRA JUJUY",
        "precio": 31200
    },
    "411140183": {
        "nombre": "REMERA FORMOSA",
        "precio": 30800
    },
    "411140184": {
        "nombre": "REMERA CHACO",
        "precio": 29900
    },
    "811147022": {
        "nombre": "MUSCULOSA RIO BERMEJITO",
        "precio": 33000
    },
    "811147023": {
        "nombre": "REMERA GIRASOLES",
        "precio": 41500
    },
    "811147024": {
        "nombre": "REMERA CARVELINA",
        "precio": 45000
    },
    "811122338": {
        "nombre": "REMERA JAZMIN BLANCO",
        "precio": 40500
    },
    "811122339": {
        "nombre": "REMERA MALVA DEL BOSQUE",
        "precio": 72000
    },
    "811122340": {
        "nombre": "MUSCULOSA MIRASOLITO",
        "precio": 79000
    },
    "811122342": {
        "nombre": "REMERA GARZA AZUL",
        "precio": 34500
    },
    "811122341": {
        "nombre": "REMERA VERBENA MORADA",
        "precio": 53500
    },
    "811122343": {
        "nombre": "REMERA ESTAMPADA CEIBO",
        "precio": 39000
    },
    "811122344": {
        "nombre": "REMERA ESTAMPADA MARIPOSA",
        "precio": 39000
    },
    "811122345": {
        "nombre": "REMERA LAURELES MUJER",
        "precio": 38000
    },
    "811138002": {
        "nombre": "VESTIDO DAMA DE NOCHE",
        "precio": 67500
    },
    "811139127": {
        "nombre": "CAMPERA VALLE DE LA LUNA",
        "precio": 101000
    },
    "811147026": {
        "nombre": "REMERA CLAVEL DEL AIRE",
        "precio": 43000
    },
    "811147027": {
        "nombre": "REMERA ROSA MOSQUETA",
        "precio": 48500
    },
    "811147028": {
        "nombre": "MUSCULOSA MARTINETA",
        "precio": 38000
    },
    "811168030": {
        "nombre": "VESTIDO SIERRAS DE FAMATINA",
        "precio": 70000
    },
    "811517002": {
        "nombre": "REMERA AZAFRAN",
        "precio": 45500
    },
    "811517003": {
        "nombre": "MUSCULOSA ORQUIDEA",
        "precio": 43000
    },
    "811545011": {
        "nombre": "VESTIDO SIERRAS DE AMBATO",
        "precio": 79500
    },
    "812139018": {
        "nombre": "PANTALON LOS BERROS",
        "precio": 75500
    },
    "411106118": {
        "nombre": "REMERA LAGUNA VERDE",
        "precio": 51500
    },
    "811545009": {
        "nombre": "REMERA BANDURRIA",
        "precio": 42500
    },
    "811545010": {
        "nombre": "POLO FLOR DE NACAR",
        "precio": 57000
    },
    "411138031": {
        "nombre": "REMERA SPEGAZZINI",
        "precio": 41500
    },
    "411138032": {
        "nombre": "POLO PIEDRA DEL AGUILA",
        "precio": 60500
    },
    "411138033": {
        "nombre": "POLO CERRO BONETE",
        "precio": 55000
    },
    "411138034": {
        "nombre": "POLO ISLA VICTORIA",
        "precio": 60500
    },
    "411139009": {
        "nombre": "BUZO FAMAILLA C/CAPUCHA",
        "precio": 89000
    },
    "411139010": {
        "nombre": "CAMPERA LAS CUEVAS",
        "precio": 103500
    },
    "411140225": {
        "nombre": "REMERA RIO AZUL",
        "precio": 36000
    },
    "411140226": {
        "nombre": "REMERA LAGO ESCONDIDO",
        "precio": 38000
    },
    "411140228": {
        "nombre": "REMERA TORRECILLAS",
        "precio": 41500
    },
    "411140229": {
        "nombre": "REMERA ESCUDO",
        "precio": 41500
    },
    "411140227": {
        "nombre": "REMERA UPSALA",
        "precio": 37000
    },
    "411140230": {
        "nombre": "REMERA MAPA",
        "precio": 41500
    },
    "411140231": {
        "nombre": "REMERA TRES ESTRELLAS",
        "precio": 38000
    },
    "411140232": {
        "nombre": "REMERA LAURELES",
        "precio": 38000
    },
    "411140233": {
        "nombre": "POLO CERRO BAGUALES",
        "precio": 47000
    },
    "411168107": {
        "nombre": "REMERA RIO TURBIO",
        "precio": 49500
    },
    "412139009": {
        "nombre": "PANTALON MALVINAS CON PUÑO",
        "precio": 82500
    },
    "412139010": {
        "nombre": "PANTALON MALVINAS RECTO",
        "precio": 82500
    },
    "411108016": {
        "nombre": "CAMPERA HUMAHUACA",
        "precio": 114000
    },
    "411122245": {
        "nombre": "REMERA MONTAÑAS",
        "precio": 32000
    },
    "411122246": {
        "nombre": "REMERA PROVINCIAS",
        "precio": 32000
    },
    "411122247": {
        "nombre": "POLO VALLE CALCHAQUIES",
        "precio": 53500
    },
    "411138030": {
        "nombre": "REMERA RETAMO",
        "precio": 43500
    },
    "411507000": {
        "nombre": "REMERA VALLE DE LA LUNA",
        "precio": 57000
    },
    "813106090": {
        "nombre": "SACO RIO MANSO",
        "precio": 96500
    },
    "U12122000": {
        "nombre": "PANTALÓN CARGO PAMPEANO RECTO",
        "precio": 88000
    },
    "U12122001": {
        "nombre": "PANTALÓN CARGO PAMPEANO CON PUÑO",
        "precio": 86000
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "511138100": {
        "nombre": "CHOMBA PIQUE MC M",
        "precio": 29000
    },
    "111122052": {
        "nombre": "REMERA BÁSICA PAMPERO 24/1 PEINADO",
        "precio": 18500
    },
    "111173001": {
        "nombre": "CHOMBA PIQUE NEODRY PAMPERO",
        "precio": 42000
    },
    "111140100": {
        "nombre": "REMERA BASICA JERSEY 24/1 H",
        "precio": 17000
    },
    "111138100": {
        "nombre": "CHOMBA PIQUE",
        "precio": 29500
    },
    "111138250": {
        "nombre": "CHOMBA PIQUE ML",
        "precio": 33500
    },
<<<<<<< HEAD
    "U61122000": {
        "nombre": "DELANTAL CON PECHERA DE JEAN COMBINADO",
        "precio": 25500
    },
    "561508511": {
        "nombre": "MONO DAMA ARCIEL",
        "precio": 95000
    },
    "561517000": {
        "nombre": "MONO DAMA MICROFIFRA C/ SPANDEX",
        "precio": 63500
    },
    "U11128001": {
        "nombre": "CASACA CON BROCHES UNISEX MANGA CORTA MICRO CON SPANDEX COLORES VARIOS",
        "precio": 43000
    },
    "U11128003": {
        "nombre": "CASACA MUJER CON BROCHES/ CUELLO MAO- MICROFIBRA CON SPANDEX - M.C",
        "precio": 38500
    },
    "U11101000": {
        "nombre": "DELANTAL CON PECHERA DE GABARDINA BLANCO",
        "precio": 23500
    },
    "U11101001": {
        "nombre": "DELANTAL CON PECHERA DE GABARDINA COLOR",
        "precio": 26500
    },
    "U11101002": {
        "nombre": "DELANTAL A LA CINTURA DE GABARDINA COLOR",
        "precio": 23500
    },
    "U11101003": {
        "nombre": "DELANTAL A LA CINTURA DE GABARDINA COLOR",
        "precio": 26500
    },
    "U11101004": {
        "nombre": "DELANTAL CRUZADO GABARDINA CORTO",
        "precio": 21500
    },
    "U11101005": {
        "nombre": "DELANTAL CRUZADO GABARDINA LARGO",
        "precio": 23300
    },
    "U12128000": {
        "nombre": "PANTALÓN CON PUÑO MICROFIBRA CON SPANDEX",
        "precio": 41500
=======
    "111138101": {
        "nombre": "CHOMBA PIQUE COMBINADA",
        "precio": 32000
    },
    "111122053": {
        "nombre": "REMERA LINCOLN",
        "precio": 17000
    },
    "111505003": {
        "nombre": "POLO PIQUE",
        "precio": 29500
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "111118205": {
        "nombre": "BUZO CANGURO FRISA DE ALGODON",
        "precio": 39000
    },
    "U61128000": {
        "nombre": "BATA CIRUGÍA MICROFIBRA",
        "precio": 38000
    },
    "561128011": {
        "nombre": "CASACA  UVE MUJER MICROFIBRA C/ SPANDEX",
        "precio": 33500
    },
    "561128012": {
        "nombre": "CASACA  NEHRU MUJER CUELLO MAO MICROFIBRA CON SPANDEX",
        "precio": 34000
    },
    "562128103": {
        "nombre": "PANTALON  NEHRU MUJER  MICROFIBRA C/SPANDEX",
        "precio": 36500
    },
    "562128102": {
        "nombre": "PANTALON  UVE MUJER MICROFIBRA C/SPANDEX",
        "precio": 36500
    },
    "161128401": {
        "nombre": "CASA NEHRU HOMBRE MICROFIBRA CON SPANDEX",
        "precio": 36500
    },
    "162128011": {
        "nombre": "PANTALON  NEHRU HOMBRE MICROFIBRA CON SPANDEX",
        "precio": 39500
    },
    "561128013": {
        "nombre": "CASACA CELINA MUJER MIFROFIBRA C/SAPANDEX",
        "precio": 33500
    },
    "562128002": {
        "nombre": "PANTALÓN CELINA MUJER MICROFIBRA C/SPANDEX",
        "precio": 36500
    },
    "111118201": {
        "nombre": "Buzo frisa cuello redondo",
        "precio": 33500
    },
    "111118202": {
        "nombre": "BUZO FRISA MEDIO CIERRE",
        "precio": 35500
    },
    "111118203": {
        "nombre": "CAMPERA FRISA CON BOLSILLO",
        "precio": 42000
    },
    "111412200": {
        "nombre": "CAMPERA POLAR",
        "precio": 36000
    },
    "111412201": {
        "nombre": "BUZO POLAR MEDIO CIERRE",
        "precio": 30000
    },
    "111412202": {
        "nombre": "CHALECO POLAR",
        "precio": 27000
    },
    "111501001": {
        "nombre": "GUARDAPOLVO ACROSEL COLOR",
        "precio": 79500
    },
    "111501100": {
        "nombre": "GUARDAPOLVO ACROSEL BLANCO",
        "precio": 77500
    },
    "111128010": {
        "nombre": "GUARDAPOLVO MICROFIBRA COLOR",
        "precio": 30500
    },
    "111128110": {
        "nombre": "GUARDAPOLVO MICROFIBRA BLANCO",
        "precio": 30500
    },
    "161128001": {
        "nombre": "CASACA UNISEX MICROFIBRA SPANDEX",
        "precio": 32500
    },
    "161128010": {
        "nombre": "CASACA UNISEX MICROFIBRA",
        "precio": 21000
    },
    "161508001": {
        "nombre": "CHAQUETA SPANDEX BLANCA",
        "precio": 52500
    },
    "161508010": {
        "nombre": "CHAQUETA SPANDEX COLOR",
        "precio": 60500
    },
    "161508500": {
        "nombre": "AMBO DISEÑO HOMBRE",
        "precio": 105000
    },
    "161508510": {
        "nombre": "AMBO ELASTIZADO HOMBRE",
        "precio": 129000
    },
    "161521001": {
        "nombre": "CHAQUETA ACROCEL HOMBRE CON SOLAPA, RECTA MC",
        "precio": 49500
    },
    "161521002": {
        "nombre": "CHAQUETA ACROSEL HOMBRE SON SOLAPA ML BLANCA",
        "precio": 54500
    },
    "161521003": {
        "nombre": "CASACA ACROCEL UNISEX",
        "precio": 47500
    },
    "161521004": {
        "nombre": "CHAQUETA ACROSEL CON SOLAPA ML COLOR",
        "precio": 62500
    },
    "161521010": {
        "nombre": "CHAQUETA ACROCEL HOMBRE C/SOLAPA RECTA COLOR MC",
        "precio": 56500
    },
    "161521013": {
        "nombre": "CHAQUETA HOMBRE ACREOCEL CUELLO MAO RECTA COLOR MC",
        "precio": 61000
    },
    "161521033": {
        "nombre": "CASACA HOMBRE ACROCEL CUELLO MAO RECTA MC",
        "precio": 53500
    },
    "161521103": {
        "nombre": "CASACA ACROCEL UNISEX COLOR",
        "precio": 54500
    },
    "161521150": {
        "nombre": "CHAQUETA CHEF UNISEX COLOR",
        "precio": 72500
    },
    "161521151": {
        "nombre": "CHAQUETA CHEF BLANCA UNISEX",
        "precio": 83500
    },
    "162101110": {
        "nombre": "ANTALON NAUTICO GABARDINA HOMBRE",
        "precio": 56500
    },
    "162128001": {
        "nombre": "PANTALÓN MICROFIBRA C/ SPANDEX",
        "precio": 37500
    },
    "162128010": {
        "nombre": "PANTALÓN MICROFIBRA",
        "precio": 23500
    },
    "162508001": {
        "nombre": "PANTALÓN SPANDEX BLANCO",
        "precio": 55500
    },
    "162508010": {
        "nombre": "PANTALÓN SPANDEX COLOR",
        "precio": 64500
    },
    "162521000": {
        "nombre": "PANTALÓN NAUTICO ACROCEL UNISEX",
        "precio": 56000
    },
    "162521101": {
        "nombre": "PANTALÓN NAUTICO ACROCEL COLOR UNISEX",
        "precio": 64500
    },
    "162521110": {
        "nombre": "PANTALÓN NAUTICO CON PUÑO COLOR",
        "precio": 76500
    },
    "162521111": {
        "nombre": "PANTALÓN NAUTICO CON PUÑO BLANCO",
        "precio": 63000
    },
    "511128000": {
        "nombre": "CASADA MUJER CON BROCHES MICOFIBRA CON SPANDEX",
        "precio": 29500
    },
    "511128003": {
        "nombre": "CASACA CON BRICHES MUJER MANGA CORTA MICRO CON SPANDEX COLORES VARIOS",
        "precio": 35500
    },
    "561128001": {
        "nombre": "CASACA MICROFIBRA CON SPANDEX DAMA",
        "precio": 30000
    },
    "561128010": {
        "nombre": "CASACA MICROFIBRA",
        "precio": 20500
    },
    "561211153": {
        "nombre": "CHAQUETA COCINERO C/SPANDEX",
        "precio": 78500
    },
    "561501320": {
        "nombre": "GUARDAPOLVO ENTALLADO C/BOTONES ALPACUNA",
        "precio": 61500
    },
    "561501410": {
        "nombre": "GUARDAPOLVO MUJER ENTALLADO EN TELA ARCIEL BL.",
        "precio": 65500
    },
    "561508000": {
        "nombre": "CHAQUETA MUJER ESCOTE CUADRADO ELASTIZADA",
        "precio": 60500
    },
    "561508001": {
        "nombre": "CASACA MUJER ACROCEL",
        "precio": 52500
    },
    "561508002": {
        "nombre": "CHAQUETA MUJER ESCOTE V CUELLO PEGADO LISO",
        "precio": 60500
    },
    "561508008": {
        "nombre": "CHAQUTA CUELLO MAO MUJER ML BLANCA",
        "precio": 48000
    },
    "561508009": {
        "nombre": "CHAQUETA CUELLO MAO MUJER ML COLOR",
        "precio": 55500
    },
    "561508010": {
        "nombre": "CHAQUETA CUELLO MAO CON BROCHES ESTAMPADO MC",
        "precio": 49990
    },
    "561508011": {
        "nombre": "CHAQUETA MUJER ESCOTE CUADRADO COLOR",
        "precio": 49990
    },
    "561508022": {
        "nombre": "CHAQUETA MUJER ESCOTE V CUELLO PEGADO COLOR",
        "precio": 60500
    },
    "561508032": {
        "nombre": "CHAQUETA MUJER ESCOTE V CUELLO PEGADO ESTAMPADO",
        "precio": 60500
    },
    "561508111": {
        "nombre": "CASACA ALFORZADA MUJER ESTAMPADA MC",
        "precio": 49990
    },
    "561508131": {
        "nombre": "CASACA MUJER ACROCEL COLOR",
        "precio": 60500
    },
    "561508500": {
        "nombre": "AMBO DISEÑO MUJER",
        "precio": 102900
    },
    "561508510": {
        "nombre": "AMBO DISEÑO MUJER COLOR",
        "precio": 105000
    },
    "561521000": {
        "nombre": "CASACA ALFORZADA MUJER, CON BROCHES, MANGA CORTA",
        "precio": 48000
    },
    "561521001": {
        "nombre": "CHAQUETA CUELLO MAO CON BROCHES MC",
        "precio": 46000
    },
    "561521002": {
        "nombre": "CHAQUETA MUJER, ENTALLADA CON VIVOS Y CIERRE, MANGA CORTA",
        "precio": 47000
    },
    "561521004": {
        "nombre": "CHAQUETA MUJER ESCOTE CRUZADO",
        "precio": 44000
    },
    "561521005": {
        "nombre": "CASACA ALFORZADA MUJER CON BROCHES ML BLANCA",
        "precio": 53000
    },
    "561521006": {
        "nombre": "CASACA ALFORZADA MUJER CON BROCHES ML COLOR",
        "precio": 55000
    },
    "561521007": {
        "nombre": "CHAQUETA MUJER ENTALLADA CON VIVOS Y CIERRE ML COLOR",
        "precio": 62500
    },
    "561521010": {
        "nombre": "CASACA ALFORZADA MUJER COLOR MC",
        "precio": 49990
    },
    "561521011": {
        "nombre": "CHAQUETA CUELLO MAO CON BROCHES COLOR MC",
        "precio": 53500
    },
    "561521012": {
        "nombre": "CHAQUETA ENTALLADA CON VIVOS Y CIERRE COLOR CON VIVO MC",
        "precio": 56500
    },
    "561521014": {
        "nombre": "CHAQUETA ENTALLADA ESTAMPADA CON VIVOS MC",
        "precio": 49990
    },
    "561521020": {
        "nombre": "CHAQUETA MUJER CUELLO MAO ML BLANCA",
        "precio": 62500
    },
    "561521100": {
        "nombre": "DELANTAL PONCHO, CON BRODERIE",
        "precio": 41000
    },
    "561521101": {
        "nombre": "DELANTAL PONCHO COLOR CANESU CRUZADO",
        "precio": 41000
    },
    "561521102": {
        "nombre": "DELANTAL PONCHO CANESU ENTERO COLOR",
        "precio": 41000
    },
    "561521104": {
        "nombre": "DELANTAL PONCHO CANESU ENTERO ESTAMPADO",
        "precio": 41000
    },
    "561521122": {
        "nombre": "DELANTAL PONCHO BLANCO CANESU ENTERO",
        "precio": 41000
    },
    "561521151": {
        "nombre": "CHAQUETA CHEF MUJER ENTALLADA",
        "precio": 63000
    },
    "561521152": {
        "nombre": "CHAQUETA CHEF MUJER ENTALLADA COLOR",
        "precio": 67000
    },
    "562101110": {
        "nombre": "PANTALÓN NAUTICO MUJER GABARDINA",
        "precio": 68500
    },
    "562128001": {
        "nombre": "PANTALÓN MUJER MICROFIBRA C/ SPANDEX",
        "precio": 35500
    },
    "562128010": {
        "nombre": "PANTALÓN MUJER MICROFIBRA",
        "precio": 23000
    },
    "562128101": {
        "nombre": "PANTALÓN MUJER SPANDEX COLOR",
        "precio": 68500
    },
    "562508001": {
        "nombre": "PANTALÓN NAUTICO SPANDEX MUJER",
        "precio": 55500
    },
    "562508101": {
        "nombre": "PANTALÓN NAUTICO MUJER EXPANDEX COLOR",
        "precio": 64500
    },
    "562508201": {
        "nombre": "PANTALÓN NAUTIOC MUJER EXPANDEX ESTAMPADO",
        "precio": 55500
    },
    "562521104": {
        "nombre": "DELANTAL PONCHO BLANCO CANESU ENTERO ESTAMPADO",
        "precio": 41000
    },
    "599533050": {
        "nombre": "COFIA/BANDANA COLOR",
        "precio": 9000
    },
    "599533060": {
        "nombre": "GORRO CHEF COLOR",
        "precio": 17500
    },
    "599533110": {
        "nombre": "COFIA/BANDANA BLANCA",
        "precio": 27500
    },
    "599533120": {
        "nombre": "GORRO CHEF BLANCO",
        "precio": 17500
    },
    "901501100": {
        "nombre": "GUARDAPOLVO NIÑO ACROSEL COLOR",
        "precio": 59000
    },
    "911501010": {
        "nombre": "GUARDAPOLVO NIÑO ACROSEL BLANCO",
        "precio": 52000
    },
    "911128001": {
        "nombre": "GUARDAPOLVO NIÑO MICROFIBRA COLOR",
        "precio": 23500
    },
    "911128010": {
        "nombre": "GUARDAPLVO NIÑO MICROFIBRA BLANCO",
        "precio": 23500
    },
<<<<<<< HEAD
=======
    "U61128000": {
        "nombre": "BATA CIRUGÍA MICROFIBRA",
        "precio": 38000
    },
    "562128102": {
        "nombre": "PANTALON  UVE MUJER MICROFIBRA C/SPANDEX",
        "precio": 36500
    },
    "161128401": {
        "nombre": "CASA NEHRU HOMBRE MICROFIBRA CON SPANDEX",
        "precio": 36500
    },
    "162128011": {
        "nombre": "PANTALON  NEHRU HOMBRE MICROFIBRA CON SPANDEX",
        "precio": 39500
    },
    "111118205": {
        "nombre": "BUZO CANGURO FRISA DE ALGODON",
        "precio": 39000
    },
    "561128011": {
        "nombre": "CASACA  UVE MUJER MICROFIBRA C/ SPANDEX",
        "precio": 33500
    },
    "561128012": {
        "nombre": "CASACA  NEHRU MUJER CUELLO MAO MICROFIBRA CON SPANDEX",
        "precio": 34000
    },
    "562128103": {
        "nombre": "PANTALON  NEHRU MUJER  MICROFIBRA C/SPANDEX",
        "precio": 36500
    },
    "U61122000": {
        "nombre": "DELANTAL CON PECHERA DE JEAN COMBINADO",
        "precio": 25500
    },
    "561508511": {
        "nombre": "MONO DAMA ARCIEL",
        "precio": 95000
    },
    "561517000": {
        "nombre": "MONO DAMA MICROFIFRA C/ SPANDEX",
        "precio": 63500
    },
    "U11101000": {
        "nombre": "DELANTAL CON PECHERA DE GABARDINA BLANCO",
        "precio": 23500
    },
    "U11101001": {
        "nombre": "DELANTAL CON PECHERA DE GABARDINA COLOR",
        "precio": 26500
    },
    "U11101002": {
        "nombre": "DELANTAL A LA CINTURA DE GABARDINA COLOR",
        "precio": 23500
    },
    "U11101003": {
        "nombre": "DELANTAL A LA CINTURA DE GABARDINA COLOR",
        "precio": 26500
    },
    "U11101004": {
        "nombre": "DELANTAL CRUZADO GABARDINA CORTO",
        "precio": 21500
    },
    "U11101005": {
        "nombre": "DELANTAL CRUZADO GABARDINA LARGO",
        "precio": 23300
    },
    "U11128001": {
        "nombre": "CASACA CON BROCHES UNISEX MANGA CORTA MICRO CON SPANDEX COLORES VARIOS",
        "precio": 43000
    },
    "U11128003": {
        "nombre": "CASACA MUJER CON BROCHES/ CUELLO MAO- MICROFIBRA CON SPANDEX - M.C",
        "precio": 38500
    },
    "U12128000": {
        "nombre": "PANTALÓN CON PUÑO MICROFIBRA CON SPANDEX",
        "precio": 41500
    },
    "561128013": {
        "nombre": "CASACA CELINA MUJER MIFROFIBRA C/SAPANDEX",
        "precio": 33500
    },
    "562128002": {
        "nombre": "PANTALÓN CELINA MUJER MICROFIBRA C/SPANDEX",
        "precio": 36500
    },
    "921214043": {
        "nombre": "ALPARGATA BASICA INFANTIL (CITEX)",
        "precio": 21000
    },
    "811514500": {
        "nombre": "CAMISA ANA MARIA FANTASIA",
        "precio": 61500
    },
    "413505000": {
        "nombre": "BUZO OCAMPO CON CAPUCHA",
        "precio": 77000
    },
    "811106299": {
        "nombre": "BUZO PAMPA GRANDE",
        "precio": 135000
    },
    "811106300": {
        "nombre": "CHALECO HUETEL",
        "precio": 115000
    },
    "811106301": {
        "nombre": "CAMPERA LAS LEÑAS",
        "precio": 99000
    },
    "811122320": {
        "nombre": "REMERA TIJERETA",
        "precio": 34500
    },
    "813501022": {
        "nombre": "SACO FUTALEUFU",
        "precio": 114000
    },
    "811122321": {
        "nombre": "REMERA LA BANDANA",
        "precio": 45000
    },
    "811122322": {
        "nombre": "POLO RIO FRIAS",
        "precio": 45000
    },
    "811147025": {
        "nombre": "REMERA LA SISTINA",
        "precio": 50500
    },
    "811521010": {
        "nombre": "REMERA LA CANDELARIA",
        "precio": 50500
    },
    "811521011": {
        "nombre": "REMERA LA RAQUEL",
        "precio": 43500
    },
    "811168029": {
        "nombre": "REMERON EL OMBU",
        "precio": 41000
    },
    "411138029": {
        "nombre": "POLO RIO DE LA PLATA",
        "precio": 60500
    },
    "411140224": {
        "nombre": "REMERA RIO DE LA PLATA",
        "precio": 34500
    },
    "811503000": {
        "nombre": "CAMISA SANTA ROSA",
        "precio": 53000
    },
    "812506040": {
        "nombre": "PANTALÓN CARGO DEL NORTE DENIM MUJER",
        "precio": 114000
    },
    "611101101": {
        "nombre": "CAMISA DIAGUITA M. ROLL UP GAB.",
        "precio": 85000
    },
    "611124001": {
        "nombre": "CAMISA ESTANCIERA",
        "precio": 75000
    },
    "812101001": {
        "nombre": "PANTALÓN PASTORA CINTURA ALTA",
        "precio": 17160
    },
    "412506019": {
        "nombre": "PANTALÓN CARGO DEL NORTE",
        "precio": 119500
    },
    "424134011": {
        "nombre": "PANCHA PIRAY",
        "precio": 98900
    },
    "424134012": {
        "nombre": "ZAPATILLA MONTECARLO",
        "precio": 110000
    },
    "424134013": {
        "nombre": "BOTA APOSTOLES",
        "precio": 50000
    },
    "411514109": {
        "nombre": "CAMISA FRENCH FANTASIA",
        "precio": 62500
    },
    "424116005": {
        "nombre": "BOTA CAMINITO",
        "precio": 38200
    },
    "423116000": {
        "nombre": "ZAPATILLA MONSERRAT",
        "precio": 25900
    },
    "423116001": {
        "nombre": "ALPARGATA RETIRO",
        "precio": 27800
    },
    "423116002": {
        "nombre": "ZAPATILLA SAAVEDRA",
        "precio": 42500
    },
    "U01545011": {
        "nombre": "JARRO ZEIT",
        "precio": 15200
    },
    "U01545012": {
        "nombre": "JARRO TITAN",
        "precio": 43300
    },
    "U06173000": {
        "nombre": "SET DE ASADO PAMPA",
        "precio": 34500
    },
    "U06173001": {
        "nombre": "JARRO RETRO",
        "precio": 11100
    },
    "U06173011": {
        "nombre": "BOTELLA PERFORMANCE",
        "precio": 13400
    },
    "U06173012": {
        "nombre": "Botella Penguin",
        "precio": 9700
    },
    "U06173013": {
        "nombre": "SET YERBERA Y AZUCARERA",
        "precio": 12700
    },
    "U06173014": {
        "nombre": "Botella Fizzy",
        "precio": 3700
    },
    "811122048": {
        "nombre": "REMERA BASICA ESC. V M.L.",
        "precio": 31000
    },
    "412101002": {
        "nombre": "PANTALÓN CARGO DEL NORTE",
        "precio": 122000
    },
    "412101003": {
        "nombre": "PANTALÓN CARGO DEL NORTE CAMUFLADO",
        "precio": 128500
    },
    "711101000": {
        "nombre": "CAMISA AVENTURA",
        "precio": 34000
    },
    "612506000": {
        "nombre": "PANTALÓN GARZA MUY ANGOSTO",
        "precio": 84700
    },
    "612506002": {
        "nombre": "PANTALÓN CARGO JESUS MARIA",
        "precio": 60000
    },
    "612506003": {
        "nombre": "PANTALÓN CARGO DEL NORTE MUJER",
        "precio": 113500
    },
    "612506004": {
        "nombre": "PANTALÓN CARGO DEL NORTE CAMUFLADO",
        "precio": 119500
    },
    "624101000": {
        "nombre": "SANDALIA ARROYITO",
        "precio": 60500
    },
    "612122000": {
        "nombre": "BOMBACHA CAMPIÑA ANGOSTA",
        "precio": 82500
    },
    "811106290": {
        "nombre": "CAMISA ANA MARIA",
        "precio": 61500
    },
    "624101001": {
        "nombre": "ZUECO SAN JUAN",
        "precio": 56000
    },
    "713506000": {
        "nombre": "CAMPERA MUJER GABARDINA SPANDEX Y PEACH",
        "precio": 91500
    },
    "811122053": {
        "nombre": "VESTIDO FATIMA",
        "precio": 55000
    },
    "811122284": {
        "nombre": "CAMISA ANA MARIA",
        "precio": 74000
    },
    "211124004": {
        "nombre": "CAMISA ESTANCIERA",
        "precio": 77500
    },
    "212122001": {
        "nombre": "BOMBACHA PRADO ANGOSTA",
        "precio": 87400
    },
    "22112200C": {
        "nombre": "ALPARGATA JEAN SIMIL YUTE",
        "precio": 21400
    },
    "221171000": {
        "nombre": "ALPARGATA FORRADA ARPILERA SUELA YUTE",
        "precio": 33000
    },
    "22121304B": {
        "nombre": "ALPARGATA GOMA EVA REFORZADA ADULTO",
        "precio": 22500
    },
    "22121306C": {
        "nombre": "ALPARGATA SIMIL YUTE INYECTADA",
        "precio": 28500
    },
    "224122000": {
        "nombre": "PANCHA RANCHO",
        "precio": 66500
    },
    "312122000": {
        "nombre": "PANTALÓN CARGO BAGUALES",
        "precio": 86000
    },
    "312122001": {
        "nombre": "BERMUDA CARGO CONDORES",
        "precio": 78000
    },
    "312101001": {
        "nombre": "PANTALÓN CARGO TAPETI H.",
        "precio": 1590
    },
    "313506000": {
        "nombre": "CAMPERA HOMBRE GABARDINA SPANDEX Y PEACH",
        "precio": 48000
    },
    "312506000": {
        "nombre": "PANTALÓN CARGO BAGUALES H ELASTIZADO",
        "precio": 99000
    },
    "411122149": {
        "nombre": "CAMISA OCAMPO",
        "precio": 75000
    },
    "411106115": {
        "nombre": "CAMISA FRENCH",
        "precio": 62500
    },
    "411103006": {
        "nombre": "CAMISA BARRACA",
        "precio": 55000
    },
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "U21116001": {
        "nombre": "ALPARGATA DE YUTE",
        "precio": 35500
    },
    "812122230": {
        "nombre": "PANTALÓN SILVESTRE",
        "precio": 93000
    },
    "411122244": {
        "nombre": "CAMISA MONTE",
        "precio": 86000
    },
    "412122217": {
        "nombre": "PANTALÓN NAUTICO",
        "precio": 80000
    },
    "412122218": {
        "nombre": "BERMUDA NAUTICO",
        "precio": 69000
    },
    "U2411604C": {
        "nombre": "ALPARGATA YUTE",
        "precio": 39000
    },
<<<<<<< HEAD
    "924106012": {
        "nombre": "SANDALIA LARA",
        "precio": 36000
    },
    "924106013": {
        "nombre": "ZAPATILLA ARI",
        "precio": 35500
    },
    "024101000": {
        "nombre": "ZAPATILLA MARTI FANT.BB H.GAB.",
        "precio": 1160
    },
    "024101001": {
        "nombre": "ZAPATILLA JUANI BB",
        "precio": 23700
    },
    "024102001": {
        "nombre": "BOTA JUANI BASICA BB FANTASIA H.",
        "precio": 1930
    },
    "024105000": {
        "nombre": "ZAPATILLA OLI BASICA BB CANVAS",
        "precio": 1320
    },
    "024105001": {
        "nombre": "ZAPATILLAS OLI",
        "precio": 15900
    },
    "024105002": {
        "nombre": "FEDE- ZAPATILLA CON ABROJO",
        "precio": 680
    },
    "024105003": {
        "nombre": "ZAPATILLA MANU",
        "precio": 6250
    },
    "024105004": {
        "nombre": "ZAPATILLA MARTI",
        "precio": 22900
    },
    "024105007": {
        "nombre": "OLI- PANCHA BB COMBINADA ESCOCES",
        "precio": 1500
    },
    "024105008": {
        "nombre": "OLI- PANCHA BB COMBINADA PRINT",
        "precio": 2030
    },
    "024105009": {
        "nombre": "ELI- NAUTICO BB ACORDONADO CAMUFLADO",
        "precio": 1170
    },
    "024105010": {
        "nombre": "BOTITA INDI BB BASICA CIERRE",
        "precio": 2030
    },
    "024105014": {
        "nombre": "ZAPATILLA MARTI FANTASIA NEGRO",
        "precio": 1930
    },
    "024105015": {
        "nombre": "ZAPATILLA MARTI FANTASIA AZUL",
        "precio": 1930
    },
    "024105016": {
        "nombre": "ZAPATILLA EMI CAMUFLADO",
        "precio": 2770
    },
    "024105017": {
        "nombre": "ZAPATILLA EMI LUNARES",
        "precio": 2770
    },
    "024116000": {
        "nombre": "ZAPATILLA MARTI FANT.BB M.CANVAS",
        "precio": 1160
    },
    "024116001": {
        "nombre": "ZAPATILLA PAULI BB C/ ABROJO CANVAS",
        "precio": 1370
    },
    "024116002": {
        "nombre": "GUILLERMINA CARO BB S/PUNTERA CANVAS",
        "precio": 1160
    },
    "024116003": {
        "nombre": "GUILLERMINA CARO FANT. BB S/PUNTERA CANV",
        "precio": 1160
    },
    "024116005": {
        "nombre": "ZAPATILLA CAMI",
        "precio": 2030
    },
    "024119000": {
        "nombre": "BOTITA CORDON VINILICO JUSTI",
        "precio": 1930
    },
    "024119001": {
        "nombre": "ZAPATILLA JOAQUI",
        "precio": 2100
    },
    "024122003": {
        "nombre": "ZAPATILLA PAULI",
        "precio": 22900
    },
    "024122004": {
        "nombre": "SLACK VALE",
        "precio": 1930
    },
    "024122005": {
        "nombre": "GUILLERMINA CATA",
        "precio": 6290
    },
    "024122006": {
        "nombre": "GUILLERMINA MICA",
        "precio": 1290
    },
    "024122007": {
        "nombre": "GUILLERMINA MAGUI",
        "precio": 17100
    },
    "024124000": {
        "nombre": "ZAPATILLA OLI FANT.BB POPLIN",
        "precio": 1320
    },
    "024138001": {
        "nombre": "ZAPATILLA MARTI FANTASIA BB H.",
        "precio": 1930
    },
    "024139000": {
        "nombre": "CAYE - ZAPATILLA ACORDONADA",
        "precio": 1760
    },
    "024140001": {
        "nombre": "ZAPATILLA MARTI FANT.BB H.JERSEY",
        "precio": 5800
    },
    "024140004": {
        "nombre": "ZAPATILLA FELI",
        "precio": 21200
    },
    "024140005": {
        "nombre": "ZAPATILLA BENJA JEAN",
        "precio": 18900
    },
    "024140006": {
        "nombre": "ZAPATILLA FELI STP",
        "precio": 21500
    },
    "024140007": {
        "nombre": "ZAPATILLA EMI STP",
        "precio": 22900
    },
    "024164000": {
        "nombre": "ZAPATILLA MARTI FANTASIA BB M.",
        "precio": 780
    },
    "024164005": {
        "nombre": "MARTI- ZAPATILLA BB ACORDONADA ESTAMPADO BATIK",
        "precio": 1760
    },
    "024164006": {
        "nombre": "MARTI- ZAPATILLA BB ACORDONADA ESTAMPADO FLORES",
        "precio": 1760
    },
    "024164007": {
        "nombre": "ZAPATILLA MARTI FANTASIA BB CORDON",
        "precio": 6330
    },
    "024164008": {
        "nombre": "ZAPATILLA INDI FANTASIA FRANCIA",
        "precio": 2730
    },
    "024164009": {
        "nombre": "ZAPATILLA INDI FANTASIA FUCSIA",
        "precio": 2730
    },
    "024168000": {
        "nombre": "BOTA JUSTI EF",
        "precio": 2100
    },
    "024410116": {
        "nombre": "ZAPATILLA JUANI",
        "precio": 490
    },
    "024500000": {
        "nombre": "ELI - NAUTICO ACORDONADO",
        "precio": 1320
    },
    "0245000000": {
        "nombre": "ELI-  NAUTICO BB ACORDONADO LISO",
        "precio": 1170
    },
    "024500001": {
        "nombre": "ZAPATILLA JUANI",
        "precio": 780
    },
    "024512000": {
        "nombre": "ZAPATILLA CAMI FANT. BB  C/ABROJO POPLIN",
        "precio": 1760
    },
    "024610116": {
        "nombre": "ZAPATILLA MANU BASICA BB",
        "precio": 24700
    },
    "024610117": {
        "nombre": "ZAPATILLA FELI BASICA BB",
        "precio": 1180
    },
    "024620105": {
        "nombre": "ZAPATILLA EMI FANT.BB.H.CANVAS C/ABROJO",
        "precio": 19900
    },
    "024620117": {
        "nombre": "ZAPATILLA BENJA BASICA C/ABROJO BB",
        "precio": 1760
    },
    "024620118": {
        "nombre": "ZAPATILLA EMI C/ABROJO FANTASIA BB M.",
        "precio": 1300
    },
    "423116000": {
        "nombre": "ZAPATILLA MONSERRAT",
        "precio": 25900
    },
    "121131002": {
        "nombre": "BOTIN YAVU",
        "precio": 100000
    },
    "121131003": {
        "nombre": "ZAPATO YAVU",
        "precio": 98500
    },
    "121131004": {
        "nombre": "ZAPATO YAVU",
        "precio": 98000
    },
    "121131007": {
        "nombre": "ZAPATILLA WERKEN",
        "precio": 125500
    },
    "121131008": {
        "nombre": "ZAPATILLA WERKEN",
        "precio": 125500
    },
    "121131009": {
        "nombre": "ZAPATILLA USHUA",
        "precio": 142000
    },
    "121131010": {
        "nombre": "ZAPATILLA USHUA",
        "precio": 141000
    },
    "121136007": {
        "nombre": "ZAPATO RUKA",
        "precio": 70000
    },
    "121136008": {
        "nombre": "BOTIN RUKA",
        "precio": 73000
    },
    "121136009": {
        "nombre": "BOTIN LAUQUEN C/P ART.349",
        "precio": 67000
    },
    "121146003": {
        "nombre": "BOTIN KAU",
        "precio": 111000
    },
    "121146006": {
        "nombre": "ZAPATO KAU",
        "precio": 107000
    },
    "121146007": {
        "nombre": "BOTIN ALENKE",
        "precio": 149000
    },
    "121146012": {
        "nombre": "BORCEGUI LEÑADOR",
        "precio": 176000
    },
    "121154001": {
        "nombre": "ZAPATO MACHI",
        "precio": 117500
    },
    "321173000": {
        "nombre": "ZAPATILLA YENU",
        "precio": 91000
    },
    "121146008": {
        "nombre": "BOTIN ALENKE",
        "precio": 149500
    },
    "121146011": {
        "nombre": "BORCEGUI LEÑADOR",
        "precio": 177000
    },
    "423116001": {
        "nombre": "ALPARGATA RETIRO",
        "precio": 27800
    },
    "423116002": {
        "nombre": "ZAPATILLA SAAVEDRA",
        "precio": 42500
    },
    "424106000": {
        "nombre": "ZUECO DEL MAR",
        "precio": 32000
    },
    "424106001": {
        "nombre": "ZAPATILLA PALERMO",
        "precio": 5120
    },
    "424116004": {
        "nombre": "ZAPATILLA COLON ADULTO HOMBRE",
        "precio": 30000
    },
    "424116005": {
        "nombre": "BOTA CAMINITO",
        "precio": 38200
    },
    "424121142": {
        "nombre": "OJOTA MARONI",
        "precio": 3090
    },
    "424523000": {
        "nombre": "OJOTA CABALLITO",
        "precio": 3470
    },
    "921106000": {
        "nombre": "BOTA BASALÚ",
        "precio": 26600
    },
    "924119000": {
        "nombre": "BOTA JOSE",
        "precio": 40500
    },
    "924121000": {
        "nombre": "GABI - DEPORTIVO BÁSICO NIÑO",
        "precio": 1590
    },
    "924122001": {
        "nombre": "PATO - ZAPATILLA FANTASIA NIÑO ABROJO",
        "precio": 27700
    },
    "924122005": {
        "nombre": "PATO - ZAPATILLA FANTASIA NIÑA ABROJO",
        "precio": 1350
    },
    "924122012": {
        "nombre": "ZAPATILLA AGUS",
        "precio": 28600
    },
    "924122013": {
        "nombre": "ZAPATILLA LIS FANTASIA CAMUFLADO",
        "precio": 31900
    },
    "924122015": {
        "nombre": "ZAPATILLA ARI FANTASIA NEGRO",
        "precio": 29500
    },
    "924122016": {
        "nombre": "ZAPATILLA ARI FANTASIA MULTICOLOR",
        "precio": 2340
    },
    "924122017": {
        "nombre": "GUILLERMINA SOFI",
        "precio": 19400
    },
    "924122018": {
        "nombre": "GUILLERMINA AMPI",
        "precio": 1495
    },
    "924122019": {
        "nombre": "ZAPATILLA PAO",
        "precio": 28400
    },
    "924122021": {
        "nombre": "GUILERMINA SOFI ESTAMPADA",
        "precio": 4740
    },
    "924122022": {
        "nombre": "ZAPATILLA GERA",
        "precio": 32900
    },
    "924122023": {
        "nombre": "ZAPATILLA TOBI",
        "precio": 33300
    },
    "924136000": {
        "nombre": "BOTINETA DESCARNE MARI",
        "precio": 1790
    },
    "924138000": {
        "nombre": "ZAPATILLA FABI FANT.M.PIQUE",
        "precio": 1320
    },
    "924139000": {
        "nombre": "JOAQUI- ZAPATILLA ACORDONADA",
        "precio": 28400
    },
    "U06173010": {
        "nombre": "Botella Island Blanca",
        "precio": 12000
    },
    "U06173016": {
        "nombre": "DESPOLVILLADOR",
        "precio": 5300
    },
    "U06173017": {
        "nombre": "JARRO BAYO",
        "precio": 23000
    },
    "U06173018": {
        "nombre": "BOTELLA WAI",
        "precio": 20000
    },
    "U06173019": {
        "nombre": "MATE C/ASA",
        "precio": 8000
    },
    "U06173020": {
        "nombre": "MOCHILA INNOVA",
        "precio": 30400
    },
    "U06173021": {
        "nombre": "SET HERRAMIENTAS",
        "precio": 24190
    },
    "U06173022": {
        "nombre": "TABLA DE BAMBOO CON SET",
        "precio": 48750
    },
    "U06173023": {
        "nombre": "SET DE CARTA LOS AMIGOS",
        "precio": 11100
    },
    "U06173024": {
        "nombre": "COOLER LUNCH",
        "precio": 37500
    },
    "U06173025": {
        "nombre": "COOLER CALIFORNIA",
        "precio": 38200
    },
    "U06173026": {
        "nombre": "COOLER AURORA",
        "precio": 70100
    },
    "U06173027": {
        "nombre": "COOLER DAKOTA",
        "precio": 14300
    },
    "U06173028": {
        "nombre": "BOETELLA ACERO INOXIDABLE ATUEL",
        "precio": 0
    },
    "U06173029": {
        "nombre": "COOLER LINE",
        "precio": 6900
    },
    "U06173032": {
        "nombre": "CUADERNO ECO 2",
        "precio": 2860
    },
    "U06173033": {
        "nombre": "CUADERNO JOURNAL",
        "precio": 8700
    },
    "U06173034": {
        "nombre": "PARAGUA TAHG134",
        "precio": 17000
    },
    "U06173040": {
        "nombre": "GORRO ACRYLIC",
        "precio": 3900
    },
    "U06173043": {
        "nombre": "GORRO FLOW",
        "precio": 15900
    },
    "U06173044": {
        "nombre": "GORRA ONE",
        "precio": 4600
    },
    "U06173045": {
        "nombre": "CUADERNO ECO 1 GRIS",
        "precio": 1890
    },
    "U06173046": {
        "nombre": "BOTELLA TOMS ALUMINIO",
        "precio": 20400
    },
    "411140153": {
        "nombre": "REMERA PASO DEL AGUILA",
        "precio": 8760
    },
    "411140154": {
        "nombre": "REMERA PUERTO DESEADO",
        "precio": 10800
    },
    "411140155": {
        "nombre": "REMERA PUERTO SAN JULIAN",
        "precio": 11760
    },
    "411140156": {
        "nombre": "POLO PUERTO BLEST",
        "precio": 9240
    },
    "411140157": {
        "nombre": "REMERA POLO PUJATO",
        "precio": 43300
    },
    "411140158": {
        "nombre": "POLO PORTEZUELO",
        "precio": 45600
    },
    "411140159": {
        "nombre": "REMERA POLO PLAYA BONITA",
        "precio": 30000
    },
    "411140161": {
        "nombre": "POLO PALERMO",
        "precio": 14880
    },
    "411140162": {
        "nombre": "POLO PERALTA",
        "precio": 13680
    },
    "411140163": {
        "nombre": "REMERA POLO PEÑALVA",
        "precio": 44400
    },
    "411140164": {
        "nombre": "REMERA NAHUEL HUAPI",
        "precio": 29900
    },
    "411140165": {
        "nombre": "REMERA LAGO TRAFUL",
        "precio": 23300
    },
    "411140166": {
        "nombre": "REMERA ALUMINE",
        "precio": 28600
    },
    "411140167": {
        "nombre": "REMERA LACAR",
        "precio": 17700
    },
    "411140168": {
        "nombre": "REMERA EPECUEN",
        "precio": 25600
    },
    "411140169": {
        "nombre": "REMERA MASCARDI",
        "precio": 10800
    },
    "411140170": {
        "nombre": "REMERA LAGO LOLOG",
        "precio": 11520
    },
    "411140171": {
        "nombre": "REMERA LAGO CHOLILA",
        "precio": 11280
    },
    "411140172": {
        "nombre": "POLO MC LAGO VIEDMA",
        "precio": 34600
    },
    "411140174": {
        "nombre": "POLO LAGO QUIROGA",
        "precio": 14400
    },
    "411140175": {
        "nombre": "POLO LAGO PAIMUN",
        "precio": 45000
    },
    "411140180": {
        "nombre": "REMERA CATAMARCA",
        "precio": 31200
    },
    "411140181": {
        "nombre": "REMERA SAN JUAN",
        "precio": 29300
    },
    "411140182": {
        "nombre": "REMRA JUJUY",
        "precio": 31200
    },
    "411140183": {
        "nombre": "REMERA FORMOSA",
        "precio": 30800
    },
    "411140184": {
        "nombre": "REMERA CHACO",
        "precio": 29900
    },
    "U01545011": {
        "nombre": "JARRO ZEIT",
        "precio": 15200
    },
    "U01545012": {
        "nombre": "JARRO TITAN",
        "precio": 43300
    },
    "U06173000": {
        "nombre": "SET DE ASADO PAMPA",
        "precio": 34500
    },
    "U06173001": {
        "nombre": "JARRO RETRO",
        "precio": 11100
    },
    "U06173011": {
        "nombre": "BOTELLA PERFORMANCE",
        "precio": 13400
    },
    "U06173012": {
        "nombre": "Botella Penguin",
        "precio": 9700
    },
    "U06173013": {
        "nombre": "SET YERBERA Y AZUCARERA",
        "precio": 12700
    },
    "U06173014": {
        "nombre": "Botella Fizzy",
        "precio": 3700
    },
    "811122048": {
        "nombre": "REMERA BASICA ESC. V M.L.",
        "precio": 31000
    },
    "812101001": {
        "nombre": "PANTALÓN PASTORA CINTURA ALTA",
        "precio": 17160
    },
    "812506040": {
        "nombre": "PANTALÓN CARGO DEL NORTE DENIM MUJER",
        "precio": 114000
    },
    "921214043": {
        "nombre": "ALPARGATA BASICA INFANTIL (CITEX)",
        "precio": 21000
    },
    "611101101": {
        "nombre": "CAMISA DIAGUITA M. ROLL UP GAB.",
        "precio": 85000
    },
    "611124001": {
        "nombre": "CAMISA ESTANCIERA",
        "precio": 75000
    },
    "711101000": {
        "nombre": "CAMISA AVENTURA",
        "precio": 34000
    },
    "612506000": {
        "nombre": "PANTALÓN GARZA MUY ANGOSTO",
        "precio": 84700
    },
    "612506002": {
        "nombre": "PANTALÓN CARGO JESUS MARIA",
        "precio": 60000
    },
    "612506003": {
        "nombre": "PANTALÓN CARGO DEL NORTE MUJER",
        "precio": 113500
    },
    "612506004": {
        "nombre": "PANTALÓN CARGO DEL NORTE CAMUFLADO",
        "precio": 119500
    },
    "624101000": {
        "nombre": "SANDALIA ARROYITO",
        "precio": 60500
    },
    "612122000": {
        "nombre": "BOMBACHA CAMPIÑA ANGOSTA",
        "precio": 82500
    },
    "811106290": {
        "nombre": "CAMISA ANA MARIA",
        "precio": 61500
    },
    "624101001": {
        "nombre": "ZUECO SAN JUAN",
        "precio": 56000
    },
    "713506000": {
        "nombre": "CAMPERA MUJER GABARDINA SPANDEX Y PEACH",
        "precio": 91500
    },
    "811122053": {
        "nombre": "VESTIDO FATIMA",
        "precio": 55000
    },
    "811122284": {
        "nombre": "CAMISA ANA MARIA",
        "precio": 74000
    },
    "412506019": {
        "nombre": "PANTALÓN CARGO DEL NORTE",
        "precio": 119500
    },
    "424134011": {
        "nombre": "PANCHA PIRAY",
        "precio": 98900
    },
    "424134012": {
        "nombre": "ZAPATILLA MONTECARLO",
        "precio": 110000
    },
    "424134013": {
        "nombre": "BOTA APOSTOLES",
        "precio": 50000
    },
    "411514109": {
        "nombre": "CAMISA FRENCH FANTASIA",
        "precio": 62500
    },
    "811514500": {
        "nombre": "CAMISA ANA MARIA FANTASIA",
        "precio": 61500
    },
    "811503000": {
        "nombre": "CAMISA SANTA ROSA",
        "precio": 53000
    },
    "412101002": {
        "nombre": "PANTALÓN CARGO DEL NORTE",
        "precio": 122000
    },
    "412101003": {
        "nombre": "PANTALÓN CARGO DEL NORTE CAMUFLADO",
        "precio": 128500
    },
    "211124004": {
        "nombre": "CAMISA ESTANCIERA",
        "precio": 77500
    },
    "212122001": {
        "nombre": "BOMBACHA PRADO ANGOSTA",
        "precio": 87400
    },
    "22112200C": {
        "nombre": "ALPARGATA JEAN SIMIL YUTE",
        "precio": 21400
    },
    "221171000": {
        "nombre": "ALPARGATA FORRADA ARPILERA SUELA YUTE",
        "precio": 33000
    },
    "22121304B": {
        "nombre": "ALPARGATA GOMA EVA REFORZADA ADULTO",
        "precio": 22500
    },
    "22121306C": {
        "nombre": "ALPARGATA SIMIL YUTE INYECTADA",
        "precio": 28500
=======
    "22121307C": {
        "nombre": "ALPARGATA SIMIL YUTE FANTASIA",
        "precio": 31500
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "311101000": {
        "nombre": "CAMISA AVENTURA H.M/L",
        "precio": 3380
    },
    "311101101": {
        "nombre": "CAMISA DIAGUITA",
        "precio": 87500
    },
    "22121308C": {
        "nombre": "ALPARGATA SIMIL YUTE COMBINADA",
        "precio": 30000
    },
<<<<<<< HEAD
    "224122000": {
        "nombre": "PANCHA RANCHO",
        "precio": 66500
    },
    "312122000": {
        "nombre": "PANTALÓN CARGO BAGUALES",
        "precio": 86000
    },
    "312122001": {
        "nombre": "BERMUDA CARGO CONDORES",
        "precio": 78000
    },
    "312101001": {
        "nombre": "PANTALÓN CARGO TAPETI H.",
        "precio": 1590
    },
    "312506000": {
        "nombre": "PANTALÓN CARGO BAGUALES H ELASTIZADO",
        "precio": 99000
    },
    "411122149": {
        "nombre": "CAMISA OCAMPO",
        "precio": 75000
    },
    "411106115": {
        "nombre": "CAMISA FRENCH",
        "precio": 62500
=======
    "22121309C": {
        "nombre": "ALPARGATA SIMIL YUTE ESTAMPADO DIGITAL",
        "precio": 31500
    },
    "224101000": {
        "nombre": "PANCHA YACARE",
        "precio": 66500
    },
    "224101002": {
        "nombre": "PANCHA YAGUARETE",
        "precio": 72500
    },
    "224134000": {
        "nombre": "BOTIN RODEO",
        "precio": 134000
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "411103006": {
        "nombre": "CAMISA BARRACA",
        "precio": 55000
    },
    "P41FM": {
        "nombre": "BOTIN PAMPERO FLOR C/PUNT ACERO",
        "precio": 68300
    },
    "P91DN": {
        "nombre": "BOTIN PAMPERO CUEROBOX C/PUNT ACERO",
        "precio": 62900
    },
<<<<<<< HEAD
    "224134000": {
        "nombre": "BOTIN RODEO",
        "precio": 134000
    },
    "224134001": {
        "nombre": "BOTIN ARRIERO",
        "precio": 134000
    },
    "U23173000": {
        "nombre": "ZAPATILLA TREKKING OTTO",
        "precio": 128500
    },
    "313506000": {
        "nombre": "CAMPERA HOMBRE GABARDINA SPANDEX Y PEACH",
        "precio": 48000
=======
    "923121000": {
        "nombre": "BOTA DE LLUVIA NIÑOS PVC KINDER",
        "precio": 36500
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "823121001": {
        "nombre": "BOTA LLUVIA MUJER PVC COLLECTION",
        "precio": 43500
    },
<<<<<<< HEAD
=======
    "321173003": {
        "nombre": "BOTIN CASTOR",
        "precio": 113500
    },
    "123121000": {
        "nombre": "BOTA NAUTICA PVC C/CUELLO NAUTILUS",
        "precio": 45500
    },
    "123300121": {
        "nombre": "BOTA JOB MASTER RURAL NEGRA",
        "precio": 36000
    },
    "123300123": {
        "nombre": "BOTA JOB MASTER BLANCA FRIGORIFICO",
        "precio": 1999
    },
    "123300130": {
        "nombre": "BOTA JOB MASTER RURAL NEGRA BAJA",
        "precio": 34200
    },
    "123303121": {
        "nombre": "BOTA NAUTICA PVC S/CUELLO NAUTILUS",
        "precio": 41500
    },
    "721144000": {
        "nombre": "ZAPATILLA CHAPELCO",
        "precio": 128500
    },
    "721144001": {
        "nombre": "ZAPATILLA LEÑAS",
        "precio": 128500
    },
    "U00173508": {
        "nombre": "PLANTILLA GEL",
        "precio": 15500
    },
    "422116000": {
        "nombre": "ZAPATILLA NOGUES",
        "precio": 71000
    },
    "321173001": {
        "nombre": "ZAPATILLA BAYO",
        "precio": 98000
    },
    "U23173000": {
        "nombre": "ZAPATILLA TREKKING OTTO",
        "precio": 128500
    },
    "U23173001": {
        "nombre": "ZAPATILLA TREKKING FITZ",
        "precio": 128500
    },
    "U23173002": {
        "nombre": "BOTÍN TREKKING TRONADOR",
        "precio": 147500
    },
    "U23173003": {
        "nombre": "BOTÍN TREKKING LANIN",
        "precio": 147500
    },
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "945173000": {
        "nombre": "BOLSA PAMPERO KIDS 221024",
        "precio": 90850
    },
<<<<<<< HEAD
=======
    "911103000": {
        "nombre": "CAMISA MANUEL M/L C/BOLS. OXF.",
        "precio": 46000
    },
    "911104000": {
        "nombre": "CAMISA JUANA DENIM C/BOLS.",
        "precio": 46000
    },
    "911104001": {
        "nombre": "CAMISA JUAN DENIM 1BOLS.",
        "precio": 46000
    },
    "911122021": {
        "nombre": "CAMISA INFANTIL MOGOTES",
        "precio": 2400
    },
    "911111103": {
        "nombre": "CAMISA SARA N. OXF M/L",
        "precio": 46000
    },
    "911122193": {
        "nombre": "CAMISA NIÑO VIYELA",
        "precio": 45000
    },
    "911122194": {
        "nombre": "CAMISA M/L NIÑA BRODERY",
        "precio": 45000
    },
    "911122195": {
        "nombre": "CAMISA NIÑA VIYELA",
        "precio": 45000
    },
    "911122037": {
        "nombre": "CAMISA FELICITAS DENIM ESTAMPADO",
        "precio": 2400
    },
    "911124001": {
        "nombre": "CAMISA EMILIA CUADROS M/L",
        "precio": 5790
    },
    "911124003": {
        "nombre": "CAMISA EMILIO CUADROS M/L",
        "precio": 46000
    },
    "911124004": {
        "nombre": "CAMISOLA ELENA M/L COMBINADA",
        "precio": 1320
    },
    "911124010": {
        "nombre": "CAMISA EMILIA N. POPLIN",
        "precio": 46000
    },
    "911124011": {
        "nombre": "CAMISA COLEGIAL M/L SIN BOLSILLO",
        "precio": 40500
    },
    "911543000": {
        "nombre": "CAMISA JOSE LINO",
        "precio": 45000
    },
    "811548000": {
        "nombre": "CAMISA MAIZANI M/C ALG LYCRA",
        "precio": 65000
    },
    "811166017": {
        "nombre": "CAMISA CLARA SIN BOLSILLO VISCOSA",
        "precio": 2400
    },
    "811533001": {
        "nombre": "CAMISA BALCARCE H CAIDO LUNARES",
        "precio": 3840
    },
    "811533002": {
        "nombre": "CAMISA BALCARCE H CAIDO LISA",
        "precio": 3840
    },
    "811533003": {
        "nombre": "CAMISA TRANCAS",
        "precio": 3840
    },
    "811533005": {
        "nombre": "CAMISA YUCUMANITA ZARA",
        "precio": 3440
    },
    "811533007": {
        "nombre": "CAMISA BASICA MAIZANI M. POPLIN RAY M/L (VENTA CORPO)",
        "precio": 48500
    },
    "811526000": {
        "nombre": "CAMISA BASICA MAIZANI M.OXFORD M/L",
        "precio": 51000
    },
    "811527000": {
        "nombre": "CAMISA BASICA MAIZANI M.ESCOCES M/L",
        "precio": 960
    },
    "811527003": {
        "nombre": "CAMISA BASICA MAIZANI M. FANTASIA M/L",
        "precio": 45000
    },
    "811527004": {
        "nombre": "CAMISA BASICA MAIZANI M. OXF RAY. M/L",
        "precio": 48500
    },
    "811543001": {
        "nombre": "CAMISA JAUREGUI LINO",
        "precio": 64000
    },
    "811543002": {
        "nombre": "VESTIDO ELEONORA ESCOTE EN V LINO",
        "precio": 75000
    },
    "811505000": {
        "nombre": "CAMISA CATAMARCA M. VIYELA M/L",
        "precio": 1840
    },
    "811505001": {
        "nombre": "CAMISA BASICA MAIZANI M. POPLIN LISO M/L",
        "precio": 48500
    },
    "811500000": {
        "nombre": "CAMISA MAIZANI M/L DENIM",
        "precio": 66000
    },
    "811501014": {
        "nombre": "CAMISA COLINA",
        "precio": 14900
    },
    "811525000": {
        "nombre": "CAMISA MAIZANI M. POPLIN ELAST. M/L",
        "precio": 69000
    },
    "811525001": {
        "nombre": "CAMISA CLARA POPLIN ESLASTIZADA M/L RAYADA",
        "precio": 2380
    },
    "811525002": {
        "nombre": "CAMISA MAIZANI M. POPLIN ELAST. FANTASIA M/L",
        "precio": 63000
    },
    "811525006": {
        "nombre": "CAMISA MARI VOLADO",
        "precio": 15600
    },
    "811525007": {
        "nombre": "CAMISA CORDOBA ELASTANO",
        "precio": 66000
    },
    "811525008": {
        "nombre": "CAMISA FORMOSA ELASTANO",
        "precio": 1490
    },
    "811148004": {
        "nombre": "CAMISA FORMOSA M. VOILE M/L",
        "precio": 65000
    },
    "811148010": {
        "nombre": "BLUSA GOYA M. S/M VOILE",
        "precio": 810
    },
    "811148016": {
        "nombre": "MUSCULOSA MANANTIALES",
        "precio": 18000
    },
    "811148017": {
        "nombre": "CAMISA UGARTECHE",
        "precio": 18000
    },
    "811148018": {
        "nombre": "MUSCULOSA LAS PERLAS ( VOLADO BLANCA MARI )",
        "precio": 1560
    },
    "811148019": {
        "nombre": "CAMISOLA VOILE- SEDA CUELLO MAO BOLADOS, PUÑO EN COPA.",
        "precio": 22000
    },
    "811148020": {
        "nombre": "CAMISA CLARA VOILE",
        "precio": 69000
    },
    "811122201": {
        "nombre": "CAMISA RAUCH DENIM",
        "precio": 18800
    },
    "811166000": {
        "nombre": "CAMISOLA CORDOBA M. M/L VISCOSA",
        "precio": 18150
    },
    "811101004": {
        "nombre": "CAMISA CAMPESTRE GABARDINA",
        "precio": 65500
    },
    "811102000": {
        "nombre": "CAMISA MAIZANI M. CORDEROY M/L",
        "precio": 73500
    },
    "811103001": {
        "nombre": "CAMISA MAIZANI M.OXF.ALG.M/L",
        "precio": 66000
    },
    "811106066": {
        "nombre": "CAMISA RANCHO",
        "precio": 18800
    },
    "811106169": {
        "nombre": "VESTIDO FESTIVAL",
        "precio": 77500
    },
    "811106170": {
        "nombre": "VESTIDO ELEONORA ESCOTE EN V FIBRANA",
        "precio": 75000
    },
    "811106171": {
        "nombre": "VESTIDO HELENA CUELLO MAO FIBRANA",
        "precio": 101000
    },
    "811106202": {
        "nombre": "CAMISA CLARA S/B CREPPE",
        "precio": 51000
    },
    "811106203": {
        "nombre": "CAMISA BALCARCE FIBRANA",
        "precio": 48800
    },
    "811106204": {
        "nombre": "CAMISA CAMPESTRE VIYELA M/L",
        "precio": 67500
    },
    "811122289": {
        "nombre": "CAMISA VOLADOS",
        "precio": 73500
    },
    "811122290": {
        "nombre": "CAMISACO LEÑADORA",
        "precio": 70500
    },
    "811122291": {
        "nombre": "CONJUNTO PIJAMA",
        "precio": 106500
    },
    "811122069": {
        "nombre": "CAMISOLA GUAMINI",
        "precio": 21300
    },
    "811122070": {
        "nombre": "CAMISA RAUCH",
        "precio": 17160
    },
    "811122263": {
        "nombre": "CAMISA RAUCH BRODERY",
        "precio": 89000
    },
    "811122264": {
        "nombre": "BLUSA CALE BRODERY",
        "precio": 70000
    },
    "811122265": {
        "nombre": "CAMISA CAÑUELAS POPLIN",
        "precio": 65500
    },
    "811122266": {
        "nombre": "CAMISA CANDELA",
        "precio": 53900
    },
    "811122267": {
        "nombre": "CAMISA CLARA ELASTIZADA",
        "precio": 63000
    },
    "811122248": {
        "nombre": "CAMISOLA GUAMINI LINO",
        "precio": 69900
    },
    "811122249": {
        "nombre": "CAMISA CLARA S/BOLS CUPRO",
        "precio": 53400
    },
    "811122250": {
        "nombre": "BLUSA CALE BODERY",
        "precio": 63000
    },
    "811122251": {
        "nombre": "BLUSA CALE VIYELA",
        "precio": 46000
    },
    "811124026": {
        "nombre": "CAMIZA MAIZANI CON CINTA HILERA",
        "precio": 1650
    },
    "811124027": {
        "nombre": "CAMISA MODELO COLINA SIMIL DENIM",
        "precio": 55400
    },
    "811124028": {
        "nombre": "CAMISA HACIENDA",
        "precio": 4230
    },
    "811124029": {
        "nombre": "VESTIDO ISABEL CON VOLADO",
        "precio": 75000
    },
    "811124030": {
        "nombre": "CAMISA BASICA 70-30 MC POLIN LISO",
        "precio": 48500
    },
    "811124031": {
        "nombre": "CAMISA BAISCA 70-30 MC POPLIN RAYADO",
        "precio": 48500
    },
    "811124032": {
        "nombre": "CAMISA CLARA S/B POPLIN",
        "precio": 17300
    },
    "811124033": {
        "nombre": "CAMISA CLARA",
        "precio": 74000
    },
    "811124000": {
        "nombre": "CAMISA MANSO M/L ESCOCESA C/BOLS.",
        "precio": 960
    },
    "811124001": {
        "nombre": "CAMISA MAIZANI M/L POPLIN",
        "precio": 66000
    },
    "811124003": {
        "nombre": "CAMISA MAIZANI M/L CUADROS",
        "precio": 65000
    },
    "811124004": {
        "nombre": "CAMISA MAIZANI M/L FANTASIA",
        "precio": 69000
    },
    "811124005": {
        "nombre": "CAMISA SOSA M/C C/BOLS.GAB.",
        "precio": 2880
    },
    "811124006": {
        "nombre": "BLUSA PAINE M/C M. PLUMETI",
        "precio": 3170
    },
    "811124008": {
        "nombre": "CAMISA MAIZANI M.POPLIN RAY. M/L",
        "precio": 1050
    },
    "811124010": {
        "nombre": "CAMISA OCAMPO M. CUADROS M/L 1BOL",
        "precio": 960
    },
    "811124011": {
        "nombre": "CAMISA OCAMPO M. CAMOUF M/L",
        "precio": 960
    },
    "811124012": {
        "nombre": "CAMISA MAIZANI CUADROS  M3/4",
        "precio": 2160
    },
    "811124013": {
        "nombre": "CAMISA MAIZANI POPLIN FANT. 3/4 C/BOLS",
        "precio": 1000
    },
    "811124020": {
        "nombre": "CAMISA MAIZANI M/C RAY",
        "precio": 1300
    },
    "811122055": {
        "nombre": "CAMISA CLARA SIN BOLSILLO POPLIN",
        "precio": 42000
    },
    "811122061": {
        "nombre": "CAMISA CONCEPCION ENCAJE",
        "precio": 29900
    },
    "811122010": {
        "nombre": "MUSCULOSA FORMOSA M.C/FRUNCES",
        "precio": 1300
    },
    "811122011": {
        "nombre": "CAMISA VERA M CUELLO MAO",
        "precio": 970
    },
    "811122032": {
        "nombre": "CAMISA PALACIO RAYADA BORDADA",
        "precio": 1650
    },
    "811122033": {
        "nombre": "CAMISA PALACIO ESCOCESA BORDADA",
        "precio": 3750
    },
    "811106260": {
        "nombre": "CAMISA CAMPESTRE",
        "precio": 60500
    },
    "811122038": {
        "nombre": "CAMISA LOS SAUCES",
        "precio": 1565
    },
    "811122039": {
        "nombre": "CAMISA PORTEÑA",
        "precio": 1650
    },
    "811122040": {
        "nombre": "CAMISA NARANJO ALGODÓN",
        "precio": 3760
    },
    "811122041": {
        "nombre": "CAMISA MAIZANI  M. FANTASIA M/C",
        "precio": 65000
    },
    "811122042": {
        "nombre": "CAMISA PALERMO",
        "precio": 1740
    },
    "811122043": {
        "nombre": "CAMISA MONTEMAR",
        "precio": 1840
    },
    "811122044": {
        "nombre": "CAMISA CENTENARIO",
        "precio": 2350
    },
    "811122221": {
        "nombre": "BLUSA CALE",
        "precio": 58000
    },
    "811122222": {
        "nombre": "CAMISA SALVIA",
        "precio": 79500
    },
    "811122110": {
        "nombre": "CAMISA VILLA MERCEDES",
        "precio": 55500
    },
    "811122111": {
        "nombre": "CAMISA CAÑUELAS LINO",
        "precio": 68000
    },
    "811122112": {
        "nombre": "CAMISA JÁUREGUI",
        "precio": 67500
    },
    "811122113": {
        "nombre": "CAMISA PILAR",
        "precio": 65000
    },
    "811122114": {
        "nombre": "CAMISA LUJÁN M/C",
        "precio": 21000
    },
    "811122115": {
        "nombre": "CAMISA RAUCH LINO",
        "precio": 67500
    },
    "811122116": {
        "nombre": "CAMISA CAMPESTRE",
        "precio": 13180
    },
    "811122117": {
        "nombre": "CAMISA GUAMANI RAYAS",
        "precio": 13230
    },
    "811122090": {
        "nombre": "CAMISA MAIZ CON CINTA HILERA",
        "precio": 4230
    },
    "411533000": {
        "nombre": "CAMISA BASICA SOLER POPLIN RAY M/L C/BOLS (VTA CORPO)",
        "precio": 49500
    },
    "411124025": {
        "nombre": "CAMISA SOLER C. BOTON MC BOLSILLO 70-30 POPLIN",
        "precio": 49500
    },
    "411124026": {
        "nombre": "CAMISA SOLER C. BOTON MC BOLSILLO 70-30 POPLIN RAYADO",
        "precio": 49500
    },
    "411505004": {
        "nombre": "CAMISA BASICA SOLER RAYADA 70/30",
        "precio": 48500
    },
    "411526000": {
        "nombre": "CAMISA BASICA SOLER OXFORD M/L C/BOLS.",
        "precio": 53000
    },
    "411527000": {
        "nombre": "CAMISA BASICA SOLER CUADROS M/L C/BOLS.",
        "precio": 48500
    },
    "411527001": {
        "nombre": "CAMISA BASICA SOLER CUADROS M/C C/BOLS.",
        "precio": 4290
    },
    "411527003": {
        "nombre": "CAMISA BASICA SOLER LISA C/BOLS.M/L",
        "precio": 49500
    },
    "411527005": {
        "nombre": "CAMISA BASICA SOLER CUADROS M/L",
        "precio": 990
    },
    "411527012": {
        "nombre": "CAMISA BASICA SOLER OXF. RAY. M/L",
        "precio": 49500
    },
    "411543000": {
        "nombre": "CAMISA SOLER LINO 1 BOL",
        "precio": 93000
    },
    "411543001": {
        "nombre": "CAMISA HILARIO CUELLO IT. SLIM FIT",
        "precio": 80500
    },
    "442122000": {
        "nombre": "BOXER",
        "precio": 25000
    },
    "411103007": {
        "nombre": "CAMISA HOMBRE CUELLO MAO",
        "precio": 70000
    },
    "411104001": {
        "nombre": "CAMISA SOLER DENIM M/L C/BOLS.",
        "precio": 70000
    },
    "411111103": {
        "nombre": "CAMISA SOLER OXFORD M/L C/BOLS.",
        "precio": 75500
    },
    "811103006": {
        "nombre": "CAMISA BASICA 70-30 MC OXFORD LISO",
        "precio": 51000
    },
    "811103007": {
        "nombre": "CAMISA BASICA 70-30 MC OXFORD RAYADO",
        "precio": 48500
    },
    "811104010": {
        "nombre": "CAMISA MAIZANI M M/L DENIM ESTAMPADO",
        "precio": 3440
    },
    "811101000": {
        "nombre": "CAMISA MANSO M/L C/BOLS. GAB.",
        "precio": 3900
    },
    "811106030": {
        "nombre": "BLUSA LAMARQUE ( CON VOLADOS FRONTALES)",
        "precio": 2160
    },
    "811106032": {
        "nombre": "BLUSA CERVANTES (CON VOLADOS EN MANGA)",
        "precio": 2160
    },
    "811106033": {
        "nombre": "CAMISA PALERMO",
        "precio": 10760
    },
    "811106034": {
        "nombre": "CAMISA BALCARSE HOMBRE CAIDO",
        "precio": 63000
    },
    "811106035": {
        "nombre": "CAMISOLA CORDOBA",
        "precio": 67500
    },
    "811122021": {
        "nombre": "CAMISA NARANJO FILAFIL",
        "precio": 1270
    },
    "811122024": {
        "nombre": "CAMISA BRODERY M/L",
        "precio": 91500
    },
    "411111124": {
        "nombre": "CAMISA SOLER POPLIN M/L C/BOLS.",
        "precio": 71000
    },
    "411101004": {
        "nombre": "CAMISA SOLER GABARDINA 1 BOLSILLO LAVADA",
        "precio": 73000
    },
    "411102000": {
        "nombre": "CAMISA SOLER DE CORDEROY 1 BOLSILLO",
        "precio": 81500
    },
    "411103002": {
        "nombre": "CAMISA SOLER NH. OXFORD RAY. M/L",
        "precio": 2300
    },
    "411103003": {
        "nombre": "CAMISA SOLER H. OXFORD M/L",
        "precio": 2300
    },
    "411103004": {
        "nombre": "CAMISA SOLER MC C. BOLSILLO 70-30 OXFORD",
        "precio": 53000
    },
    "411103005": {
        "nombre": "CAMISA SOLER C. BOTON MC BOLSILLO 70-30 OXFORD RAYADO",
        "precio": 49500
    },
    "411122007": {
        "nombre": "CAMISA SOLER VIYELA M/L C/BOLS",
        "precio": 76000
    },
    "411122002": {
        "nombre": "CAMISA HOMBRE CUELLO MAO",
        "precio": 75000
    },
    "411122017": {
        "nombre": "CAMISA SOLER BAMBULA CUADROS M/C C/BOLS",
        "precio": 2280
    },
    "411122018": {
        "nombre": "CAMISA SOLER BAMBULA RAYAS M/C C/BOLS",
        "precio": 3990
    },
    "411122019": {
        "nombre": "CAMISA CEFERINO CUELLO ITALIANO FANTASIA M/L S/BOLS",
        "precio": 80500
    },
    "411122025": {
        "nombre": "CAMISA CUELLO ITALIANO CORTE NORMAL",
        "precio": 2090
    },
    "411122020": {
        "nombre": "CAMISA SOLER CUELLO ITALIANO LISA M/L S/BOLS",
        "precio": 80500
    },
    "411122021": {
        "nombre": "CAMISA SOLER LINO LISA M/L C/BOLS",
        "precio": 15300
    },
    "411122022": {
        "nombre": "CAMISA SOLER LINO RAYAS M/L C/BOLS",
        "precio": 3490
    },
    "411122023": {
        "nombre": "CAMISA SOLER LINO CUADROS M/L C/BOLS",
        "precio": 22900
    },
    "411122143": {
        "nombre": "CAMISA SOLER CUELLO ITALIANO S/B LINO",
        "precio": 88500
    },
    "411122144": {
        "nombre": "CAMISA RODEO",
        "precio": 21600
    },
    "411124000": {
        "nombre": "CAMISA SOLER M/L H. GAB.",
        "precio": 11020
    },
    "411124001": {
        "nombre": "CAMISA SOLER CUELLO INGLES BOTON ML C/B POPLIN CUADROS",
        "precio": 69000
    },
    "411122013": {
        "nombre": "CAMISA SOLER M/C LINO",
        "precio": 77500
    },
    "411124002": {
        "nombre": "CAMISA FRENCH M/L C/2BOLS.",
        "precio": 3000
    },
    "411124007": {
        "nombre": "CAMISA BASICA SOLER CUADROS M/L C/BOLS.",
        "precio": 2360
    },
    "411124009": {
        "nombre": "CAMISA ARZE H. POPLIN M/L",
        "precio": 990
    },
    "411124011": {
        "nombre": "CAMISA SOLER H. POPLIN CUADROS M/C C/BOL",
        "precio": 72500
    },
    "411124004": {
        "nombre": "CAMISA SOLER POPLIN ESCOCES M/L C/BOLS.",
        "precio": 990
    },
    "411124005": {
        "nombre": "CAMISA CASTELLI RAYAS C/A 1BOLS.",
        "precio": 69000
    },
    "411124021": {
        "nombre": "CAMISA SOLER CUELLO ITALIANO RAYAS S/BOLSILLO",
        "precio": 80500
    },
    "411124023": {
        "nombre": "CAMISA SOLER POPLIN M/L C CINTA",
        "precio": 1840
    },
    "411122104": {
        "nombre": "CAMISA CEFERINO CUELLO ITALIANO SIN BOTON M|L SIN BOLSILLO - FIBRANA",
        "precio": 17900
    },
    "411122105": {
        "nombre": "CAMISA CEFERINO CUELLO ITALIANO SIN BOTON M|L SIN BOLSILLO POPLIN LISA",
        "precio": 17900
    },
    "411122057": {
        "nombre": "CAMISA SOLER ÍNDIGO M/C C/BOLS",
        "precio": 2280
    },
    "411122082": {
        "nombre": "CAMISA SALAS C/CINTA",
        "precio": 4620
    },
    "411122206": {
        "nombre": "CAMISA SOLER CUELLO MAO",
        "precio": 82000
    },
    "411124022": {
        "nombre": "CAMISA SOLER CUELLO ITALIANO CUADROS S/BOLSILLO",
        "precio": 80500
    },
    "411122207": {
        "nombre": "CAMISA MONTURA",
        "precio": 82000
    },
    "411122208": {
        "nombre": "CAMISA SOLER CUELLO INGLES M/C FANTASIA",
        "precio": 42000
    },
    "411122227": {
        "nombre": "CAMISA SOLER CUELLO ITALIANO COMBINADA",
        "precio": 72500
    },
    "411122228": {
        "nombre": "CAMISA SOLER CUELLO ITALIANO SIN BOTON M/L",
        "precio": 80500
    },
    "411122229": {
        "nombre": "CAMISA SOLER CUELLO ITALIANO SIN BOTON M/L",
        "precio": 80500
    },
    "411122230": {
        "nombre": "CAMISACO LEÑADOR",
        "precio": 86500
    },
    "U11106008": {
        "nombre": "CAMISA VIYELA CON CORDERITO",
        "precio": 100500
    },
    "411103008": {
        "nombre": "CAMISA SAN LUIS CUELLO SEMI ABIERTO",
        "precio": 81000
    },
    "U12122002": {
        "nombre": "PANTALÓN PIJAMA",
        "precio": 61500
    },
    "411528002": {
        "nombre": "CAMISA SOLER CUELLO ITALIANO",
        "precio": 69500
    },
    "411528003": {
        "nombre": "CAMISA SOLER CUELLO ITALIANO",
        "precio": 69500
    },
    "411528004": {
        "nombre": "CAMISA SOLER CUELLO ITALIANO",
        "precio": 69500
    },
    "411124027": {
        "nombre": "CAMISA HILARIO CUELLO ITALIANO SLIM FIT RAYA",
        "precio": 80500
    },
    "411124028": {
        "nombre": "CAMISA HILARIO CUELLO ITALIANO SLIM FIT FANTASIA",
        "precio": 80500
    },
    "411124029": {
        "nombre": "CAMISA HILARIO CUELLO ITALIANO SLIM FIT LISO",
        "precio": 80500
    },
    "811122319": {
        "nombre": "CAMISA CÓRDOBA VIYELA",
        "precio": 76000
    },
    "811501021": {
        "nombre": "CAMISA CLARA S/BOLSILLO GASA",
        "precio": 68500
    },
    "811536004": {
        "nombre": "CAMISA CLARA S/BOLSILLO CHAMBRAY C/SPANDEX",
        "precio": 74000
    },
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "411122243": {
        "nombre": "CAMISA CUELLO MAO MEDIA CARTERA",
        "precio": 82000
    },
    "811122314": {
        "nombre": "VESTIDO AMALIA",
        "precio": 87500
    },
    "811122315": {
        "nombre": "CAMISA LUZ",
        "precio": 75000
    },
    "811122316": {
        "nombre": "CAMISA LUCIA",
        "precio": 78500
    },
    "811122317": {
        "nombre": "CAMISA LUCIA RAYADA",
        "precio": 82500
    },
    "811122318": {
        "nombre": "CAMISA CLARA BRODERIE",
        "precio": 77500
<<<<<<< HEAD
=======
    },
    "411122256": {
        "nombre": "CAMISA ROCA",
        "precio": 79500
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "U11106008": {
        "nombre": "CAMISA VIYELA CON CORDERITO",
        "precio": 100500
    },
    "U12122002": {
        "nombre": "PANTALÓN PIJAMA",
        "precio": 61500
    },
    "411124027": {
        "nombre": "CAMISA HILARIO CUELLO ITALIANO SLIM FIT RAYA",
        "precio": 80500
    },
    "411124028": {
        "nombre": "CAMISA HILARIO CUELLO ITALIANO SLIM FIT FANTASIA",
        "precio": 80500
    },
    "411124029": {
        "nombre": "CAMISA HILARIO CUELLO ITALIANO SLIM FIT LISO",
        "precio": 80500
    },
    "811122319": {
        "nombre": "CAMISA CÓRDOBA VIYELA",
        "precio": 76000
    },
    "811501021": {
        "nombre": "CAMISA CLARA S/BOLSILLO GASA",
        "precio": 68500
    },
    "811536004": {
        "nombre": "CAMISA CLARA S/BOLSILLO CHAMBRAY C/SPANDEX",
        "precio": 74000
    },
    "411103008": {
        "nombre": "CAMISA SAN LUIS CUELLO SEMI ABIERTO",
        "precio": 81000
    },
    "411528002": {
        "nombre": "CAMISA SOLER CUELLO ITALIANO",
        "precio": 69500
    },
    "411528003": {
        "nombre": "CAMISA SOLER CUELLO ITALIANO",
        "precio": 69500
    },
    "411528004": {
        "nombre": "CAMISA SOLER CUELLO ITALIANO",
        "precio": 69500
    },
    "811122334": {
        "nombre": "CAMISA LINO MERCEDES",
        "precio": 87000
    },
    "811122335": {
        "nombre": "CAMISA MARIANA PLUMETI",
        "precio": 82000
    },
    "811122336": {
        "nombre": "CAMISA ELOISA",
        "precio": 87000
    },
    "811122337": {
        "nombre": "CAMISA ELOISA BORDADO",
        "precio": 92000
    },
    "811148022": {
        "nombre": "CAMISA MARIANA",
        "precio": 82000
    },
    "811148023": {
        "nombre": "CAMISA SOLANA",
        "precio": 82000
    },
    "811148024": {
        "nombre": "BLUSA VANESA",
        "precio": 82000
    },
    "811512043": {
        "nombre": "CAMISA SOFIA",
        "precio": 75000
    },
<<<<<<< HEAD
    "911122332": {
        "nombre": "MUSCULOSA VIOLETA",
        "precio": 50500
    },
    "911122333": {
        "nombre": "CAMISA TEO",
        "precio": 50500
    },
    "911122334": {
        "nombre": "CAMISA IAN",
        "precio": 50500
    },
    "911122335": {
        "nombre": "CAMISA JARDIN",
        "precio": 60500
    },
    "411122256": {
        "nombre": "CAMISA ROCA",
        "precio": 79500
    },
    "411122257": {
        "nombre": "CAMISA BELGRANO",
        "precio": 79500
    },
    "411122258": {
        "nombre": "CAMISA PASO",
        "precio": 79500
    },
    "411124033": {
        "nombre": "CAMISA SAN LUIS",
        "precio": 101500
    },
    "911103000": {
        "nombre": "CAMISA MANUEL M/L C/BOLS. OXF.",
        "precio": 46000
    },
    "911104000": {
        "nombre": "CAMISA JUANA DENIM C/BOLS.",
        "precio": 46000
    },
    "911104001": {
        "nombre": "CAMISA JUAN DENIM 1BOLS.",
        "precio": 46000
    },
    "911122021": {
        "nombre": "CAMISA INFANTIL MOGOTES",
        "precio": 2400
    },
    "911111103": {
        "nombre": "CAMISA SARA N. OXF M/L",
        "precio": 46000
    },
    "911122037": {
        "nombre": "CAMISA FELICITAS DENIM ESTAMPADO",
        "precio": 2400
    },
    "911122193": {
        "nombre": "CAMISA NIÑO VIYELA",
        "precio": 45000
    },
    "911122194": {
        "nombre": "CAMISA M/L NIÑA BRODERY",
        "precio": 45000
    },
    "911122195": {
        "nombre": "CAMISA NIÑA VIYELA",
        "precio": 45000
    },
    "911124001": {
        "nombre": "CAMISA EMILIA CUADROS M/L",
        "precio": 5790
    },
    "911124003": {
        "nombre": "CAMISA EMILIO CUADROS M/L",
        "precio": 46000
    },
    "911124004": {
        "nombre": "CAMISOLA ELENA M/L COMBINADA",
        "precio": 1320
    },
    "911124010": {
        "nombre": "CAMISA EMILIA N. POPLIN",
        "precio": 46000
    },
    "911124011": {
        "nombre": "CAMISA COLEGIAL M/L SIN BOLSILLO",
        "precio": 40500
    },
    "911543000": {
        "nombre": "CAMISA JOSE LINO",
        "precio": 45000
    },
    "811548000": {
        "nombre": "CAMISA MAIZANI M/C ALG LYCRA",
        "precio": 65000
    },
    "811166017": {
        "nombre": "CAMISA CLARA SIN BOLSILLO VISCOSA",
        "precio": 2400
    },
    "811505000": {
        "nombre": "CAMISA CATAMARCA M. VIYELA M/L",
        "precio": 1840
    },
    "811505001": {
        "nombre": "CAMISA BASICA MAIZANI M. POPLIN LISO M/L",
        "precio": 48500
    },
    "811501014": {
        "nombre": "CAMISA COLINA",
        "precio": 14900
    },
    "811122201": {
        "nombre": "CAMISA RAUCH DENIM",
        "precio": 18800
    },
    "811166000": {
        "nombre": "CAMISOLA CORDOBA M. M/L VISCOSA",
        "precio": 18150
    },
    "811500000": {
        "nombre": "CAMISA MAIZANI M/L DENIM",
        "precio": 66000
    },
    "811525000": {
        "nombre": "CAMISA MAIZANI M. POPLIN ELAST. M/L",
        "precio": 69000
    },
    "811525001": {
        "nombre": "CAMISA CLARA POPLIN ESLASTIZADA M/L RAYADA",
        "precio": 2380
    },
    "811525002": {
        "nombre": "CAMISA MAIZANI M. POPLIN ELAST. FANTASIA M/L",
        "precio": 63000
    },
    "811526000": {
        "nombre": "CAMISA BASICA MAIZANI M.OXFORD M/L",
        "precio": 51000
    },
    "811527000": {
        "nombre": "CAMISA BASICA MAIZANI M.ESCOCES M/L",
        "precio": 960
    },
    "811527003": {
        "nombre": "CAMISA BASICA MAIZANI M. FANTASIA M/L",
        "precio": 45000
    },
    "811527004": {
        "nombre": "CAMISA BASICA MAIZANI M. OXF RAY. M/L",
        "precio": 48500
    },
    "811525006": {
        "nombre": "CAMISA MARI VOLADO",
        "precio": 15600
    },
    "811525007": {
        "nombre": "CAMISA CORDOBA ELASTANO",
        "precio": 66000
    },
    "811525008": {
        "nombre": "CAMISA FORMOSA ELASTANO",
        "precio": 1490
    },
    "811533001": {
        "nombre": "CAMISA BALCARCE H CAIDO LUNARES",
        "precio": 3840
    },
    "811533002": {
        "nombre": "CAMISA BALCARCE H CAIDO LISA",
        "precio": 3840
    },
    "811533003": {
        "nombre": "CAMISA TRANCAS",
        "precio": 3840
    },
    "811533005": {
        "nombre": "CAMISA YUCUMANITA ZARA",
        "precio": 3440
    },
    "811533007": {
        "nombre": "CAMISA BASICA MAIZANI M. POPLIN RAY M/L (VENTA CORPO)",
        "precio": 48500
    },
    "811543001": {
        "nombre": "CAMISA JAUREGUI LINO",
        "precio": 64000
    },
    "811543002": {
        "nombre": "VESTIDO ELEONORA ESCOTE EN V LINO",
        "precio": 75000
    },
    "811122069": {
        "nombre": "CAMISOLA GUAMINI",
        "precio": 21300
    },
    "811122070": {
        "nombre": "CAMISA RAUCH",
        "precio": 17160
    },
    "811148016": {
        "nombre": "MUSCULOSA MANANTIALES",
        "precio": 18000
    },
    "811148017": {
        "nombre": "CAMISA UGARTECHE",
        "precio": 18000
    },
    "811148018": {
        "nombre": "MUSCULOSA LAS PERLAS ( VOLADO BLANCA MARI )",
        "precio": 1560
    },
    "811148019": {
        "nombre": "CAMISOLA VOILE- SEDA CUELLO MAO BOLADOS, PUÑO EN COPA.",
        "precio": 22000
    },
    "811148020": {
        "nombre": "CAMISA CLARA VOILE",
        "precio": 69000
    },
    "811148010": {
        "nombre": "BLUSA GOYA M. S/M VOILE",
        "precio": 810
    },
    "811148004": {
        "nombre": "CAMISA FORMOSA M. VOILE M/L",
        "precio": 65000
    },
    "811101004": {
        "nombre": "CAMISA CAMPESTRE GABARDINA",
        "precio": 65500
    },
    "811102000": {
        "nombre": "CAMISA MAIZANI M. CORDEROY M/L",
        "precio": 73500
    },
    "811103001": {
        "nombre": "CAMISA MAIZANI M.OXF.ALG.M/L",
        "precio": 66000
    },
    "22121309C": {
        "nombre": "ALPARGATA SIMIL YUTE ESTAMPADO DIGITAL",
        "precio": 31500
    },
    "22121307C": {
        "nombre": "ALPARGATA SIMIL YUTE FANTASIA",
        "precio": 31500
    },
    "224101000": {
        "nombre": "PANCHA YACARE",
        "precio": 66500
    },
    "224101002": {
        "nombre": "PANCHA YAGUARETE",
        "precio": 72500
    },
    "U23173001": {
        "nombre": "ZAPATILLA TREKKING FITZ",
        "precio": 128500
    },
    "U23173002": {
        "nombre": "BOTÍN TREKKING TRONADOR",
        "precio": 147500
    },
    "U23173003": {
        "nombre": "BOTÍN TREKKING LANIN",
        "precio": 147500
    },
    "U00173508": {
        "nombre": "PLANTILLA GEL",
        "precio": 15500
    },
    "321173001": {
        "nombre": "ZAPATILLA BAYO",
        "precio": 98000
    },
    "422116000": {
        "nombre": "ZAPATILLA NOGUES",
        "precio": 71000
    },
    "123121000": {
        "nombre": "BOTA NAUTICA PVC C/CUELLO NAUTILUS",
        "precio": 45500
    },
    "811103006": {
        "nombre": "CAMISA BASICA 70-30 MC OXFORD LISO",
        "precio": 51000
    },
    "811103007": {
        "nombre": "CAMISA BASICA 70-30 MC OXFORD RAYADO",
        "precio": 48500
    },
    "811104010": {
        "nombre": "CAMISA MAIZANI M M/L DENIM ESTAMPADO",
        "precio": 3440
    },
    "811106202": {
        "nombre": "CAMISA CLARA S/B CREPPE",
        "precio": 51000
    },
    "811106203": {
        "nombre": "CAMISA BALCARCE FIBRANA",
        "precio": 48800
    },
    "811106204": {
        "nombre": "CAMISA CAMPESTRE VIYELA M/L",
        "precio": 67500
    },
    "811106169": {
        "nombre": "VESTIDO FESTIVAL",
        "precio": 77500
    },
    "811106170": {
        "nombre": "VESTIDO ELEONORA ESCOTE EN V FIBRANA",
        "precio": 75000
    },
    "811106171": {
        "nombre": "VESTIDO HELENA CUELLO MAO FIBRANA",
        "precio": 101000
    },
    "811106066": {
        "nombre": "CAMISA RANCHO",
        "precio": 18800
    },
    "811101000": {
        "nombre": "CAMISA MANSO M/L C/BOLS. GAB.",
        "precio": 3900
    },
    "811106030": {
        "nombre": "BLUSA LAMARQUE ( CON VOLADOS FRONTALES)",
        "precio": 2160
    },
    "811106032": {
        "nombre": "BLUSA CERVANTES (CON VOLADOS EN MANGA)",
        "precio": 2160
    },
    "811106033": {
        "nombre": "CAMISA PALERMO",
        "precio": 10760
    },
    "811106034": {
        "nombre": "CAMISA BALCARSE HOMBRE CAIDO",
        "precio": 63000
    },
    "811106035": {
        "nombre": "CAMISOLA CORDOBA",
        "precio": 67500
    },
    "811122090": {
        "nombre": "CAMISA MAIZ CON CINTA HILERA",
        "precio": 4230
    },
    "811122289": {
        "nombre": "CAMISA VOLADOS",
        "precio": 73500
    },
    "811122290": {
        "nombre": "CAMISACO LEÑADORA",
        "precio": 70500
    },
    "811122291": {
        "nombre": "CONJUNTO PIJAMA",
        "precio": 106500
    },
    "811124026": {
        "nombre": "CAMIZA MAIZANI CON CINTA HILERA",
        "precio": 1650
    },
    "811124027": {
        "nombre": "CAMISA MODELO COLINA SIMIL DENIM",
        "precio": 55400
    },
    "811124028": {
        "nombre": "CAMISA HACIENDA",
        "precio": 4230
    },
    "811124029": {
        "nombre": "VESTIDO ISABEL CON VOLADO",
        "precio": 75000
    },
    "811124030": {
        "nombre": "CAMISA BASICA 70-30 MC POLIN LISO",
        "precio": 48500
    },
    "811124031": {
        "nombre": "CAMISA BAISCA 70-30 MC POPLIN RAYADO",
        "precio": 48500
    },
    "811124032": {
        "nombre": "CAMISA CLARA S/B POPLIN",
        "precio": 17300
    },
    "811124033": {
        "nombre": "CAMISA CLARA",
        "precio": 74000
    },
    "811124000": {
        "nombre": "CAMISA MANSO M/L ESCOCESA C/BOLS.",
        "precio": 960
    },
    "811124001": {
        "nombre": "CAMISA MAIZANI M/L POPLIN",
        "precio": 66000
    },
    "811124003": {
        "nombre": "CAMISA MAIZANI M/L CUADROS",
        "precio": 65000
    },
    "811124004": {
        "nombre": "CAMISA MAIZANI M/L FANTASIA",
        "precio": 30000
    },
    "811122038": {
        "nombre": "CAMISA LOS SAUCES",
        "precio": 1565
    },
    "811122039": {
        "nombre": "CAMISA PORTEÑA",
        "precio": 1650
    },
    "811122040": {
        "nombre": "CAMISA NARANJO ALGODÓN",
        "precio": 3760
    },
    "811122041": {
        "nombre": "CAMISA MAIZANI  M. FANTASIA M/C",
        "precio": 65000
    },
    "811122042": {
        "nombre": "CAMISA PALERMO",
        "precio": 1740
    },
    "811122043": {
        "nombre": "CAMISA MONTEMAR",
        "precio": 1840
    },
    "811122044": {
        "nombre": "CAMISA CENTENARIO",
        "precio": 2350
    },
    "811122221": {
        "nombre": "BLUSA CALE",
        "precio": 58000
    },
    "811122222": {
        "nombre": "CAMISA SALVIA",
        "precio": 79500
    },
    "811122110": {
        "nombre": "CAMISA VILLA MERCEDES",
        "precio": 55500
    },
    "811122111": {
        "nombre": "CAMISA CAÑUELAS LINO",
        "precio": 68000
    },
    "811122112": {
        "nombre": "CAMISA JÁUREGUI",
        "precio": 67500
    },
    "811122113": {
        "nombre": "CAMISA PILAR",
        "precio": 65000
    },
    "811122114": {
        "nombre": "CAMISA LUJÁN M/C",
        "precio": 21000
    },
    "811122115": {
        "nombre": "CAMISA RAUCH LINO",
        "precio": 67500
    },
    "811122116": {
        "nombre": "CAMISA CAMPESTRE",
        "precio": 13180
    },
    "811122117": {
        "nombre": "CAMISA GUAMANI RAYAS",
        "precio": 13230
    },
    "811122061": {
        "nombre": "CAMISA CONCEPCION ENCAJE",
        "precio": 29900
    },
    "811122032": {
        "nombre": "CAMISA PALACIO RAYADA BORDADA",
        "precio": 1650
    },
    "811122033": {
        "nombre": "CAMISA PALACIO ESCOCESA BORDADA",
        "precio": 3750
    },
    "811106260": {
        "nombre": "CAMISA CAMPESTRE",
        "precio": 60500
    },
    "811122010": {
        "nombre": "MUSCULOSA FORMOSA M.C/FRUNCES",
        "precio": 1300
    },
    "811122011": {
        "nombre": "CAMISA VERA M CUELLO MAO",
        "precio": 970
    },
    "411533000": {
        "nombre": "CAMISA BASICA SOLER POPLIN RAY M/L C/BOLS (VTA CORPO)",
        "precio": 49500
    },
    "411526000": {
        "nombre": "CAMISA BASICA SOLER OXFORD M/L C/BOLS.",
        "precio": 53000
    },
    "411527000": {
        "nombre": "CAMISA BASICA SOLER CUADROS M/L C/BOLS.",
        "precio": 48500
    },
    "411527001": {
        "nombre": "CAMISA BASICA SOLER CUADROS M/C C/BOLS.",
        "precio": 4290
    },
    "411527003": {
        "nombre": "CAMISA BASICA SOLER LISA C/BOLS.M/L",
        "precio": 49500
    },
    "411527005": {
        "nombre": "CAMISA BASICA SOLER CUADROS M/L",
        "precio": 990
    },
    "411527012": {
        "nombre": "CAMISA BASICA SOLER OXF. RAY. M/L",
        "precio": 49500
    },
    "411543000": {
        "nombre": "CAMISA SOLER LINO 1 BOL",
        "precio": 93000
    },
    "411543001": {
        "nombre": "CAMISA HILARIO CUELLO IT. SLIM FIT",
        "precio": 80500
    },
    "411505004": {
        "nombre": "CAMISA BASICA SOLER RAYADA 70/30",
        "precio": 48500
    },
    "411124025": {
        "nombre": "CAMISA SOLER C. BOTON MC BOLSILLO 70-30 POPLIN",
        "precio": 49500
    },
    "411124026": {
        "nombre": "CAMISA SOLER C. BOTON MC BOLSILLO 70-30 POPLIN RAYADO",
        "precio": 49500
    },
    "442122000": {
        "nombre": "BOXER",
        "precio": 25000
    },
    "411101004": {
        "nombre": "CAMISA SOLER GABARDINA 1 BOLSILLO LAVADA",
        "precio": 73000
    },
    "411102000": {
        "nombre": "CAMISA SOLER DE CORDEROY 1 BOLSILLO",
        "precio": 81500
    },
    "411103002": {
        "nombre": "CAMISA SOLER NH. OXFORD RAY. M/L",
        "precio": 2300
    },
    "411103003": {
        "nombre": "CAMISA SOLER H. OXFORD M/L",
        "precio": 2300
    },
    "411103004": {
        "nombre": "CAMISA SOLER MC C. BOLSILLO 70-30 OXFORD",
        "precio": 53000
    },
    "411103005": {
        "nombre": "CAMISA SOLER C. BOTON MC BOLSILLO 70-30 OXFORD RAYADO",
        "precio": 49500
    },
    "411103007": {
        "nombre": "CAMISA HOMBRE CUELLO MAO",
        "precio": 70000
    },
    "411104001": {
        "nombre": "CAMISA SOLER DENIM M/L C/BOLS.",
        "precio": 70000
    },
    "811124005": {
        "nombre": "CAMISA SOSA M/C C/BOLS.GAB.",
        "precio": 2880
    },
    "811124006": {
        "nombre": "BLUSA PAINE M/C M. PLUMETI",
        "precio": 3170
    },
    "811124008": {
        "nombre": "CAMISA MAIZANI M.POPLIN RAY. M/L",
        "precio": 1050
    },
    "811124010": {
        "nombre": "CAMISA OCAMPO M. CUADROS M/L 1BOL",
        "precio": 960
    },
    "811124011": {
        "nombre": "CAMISA OCAMPO M. CAMOUF M/L",
        "precio": 960
    },
    "811124012": {
        "nombre": "CAMISA MAIZANI CUADROS  M3/4",
        "precio": 2160
    },
    "811124013": {
        "nombre": "CAMISA MAIZANI POPLIN FANT. 3/4 C/BOLS",
        "precio": 1000
    },
    "811124020": {
        "nombre": "CAMISA MAIZANI M/C RAY",
        "precio": 1300
    },
    "811122055": {
        "nombre": "CAMISA CLARA SIN BOLSILLO POPLIN",
        "precio": 42000
    },
    "811122263": {
        "nombre": "CAMISA RAUCH BRODERY",
        "precio": 89000
    },
    "811122264": {
        "nombre": "BLUSA CALE BRODERY",
        "precio": 70000
    },
    "811122265": {
        "nombre": "CAMISA CAÑUELAS POPLIN",
        "precio": 65500
    },
    "811122266": {
        "nombre": "CAMISA CANDELA",
        "precio": 53900
    },
    "811122267": {
        "nombre": "CAMISA CLARA ELASTIZADA",
        "precio": 63000
    },
    "811122248": {
        "nombre": "CAMISOLA GUAMINI LINO",
        "precio": 69900
    },
    "811122249": {
        "nombre": "CAMISA CLARA S/BOLS CUPRO",
        "precio": 53400
    },
    "811122250": {
        "nombre": "BLUSA CALE BODERY",
        "precio": 63000
    },
    "811122251": {
        "nombre": "BLUSA CALE VIYELA",
        "precio": 46000
    },
    "811122021": {
        "nombre": "CAMISA NARANJO FILAFIL",
        "precio": 1270
    },
    "811122024": {
        "nombre": "CAMISA BRODERY M/L",
        "precio": 91500
    },
    "123300121": {
        "nombre": "BOTA JOB MASTER RURAL NEGRA",
        "precio": 36000
    },
    "123300123": {
        "nombre": "BOTA JOB MASTER BLANCA FRIGORIFICO",
        "precio": 1999
    },
    "123300130": {
        "nombre": "BOTA JOB MASTER RURAL NEGRA BAJA",
        "precio": 34200
    },
    "123303121": {
        "nombre": "BOTA NAUTICA PVC S/CUELLO NAUTILUS",
        "precio": 41500
    },
    "321173003": {
        "nombre": "BOTIN CASTOR",
        "precio": 113500
    },
    "721144000": {
        "nombre": "ZAPATILLA CHAPELCO",
        "precio": 128500
    },
    "721144001": {
        "nombre": "ZAPATILLA LEÑAS",
        "precio": 128500
    },
    "923121000": {
        "nombre": "BOTA DE LLUVIA NIÑOS PVC KINDER",
        "precio": 36500
    },
    "411111103": {
        "nombre": "CAMISA SOLER OXFORD M/L C/BOLS.",
        "precio": 75500
    },
    "411111124": {
        "nombre": "CAMISA SOLER POPLIN M/L C/BOLS.",
        "precio": 71000
    },
    "411122002": {
        "nombre": "CAMISA HOMBRE CUELLO MAO",
        "precio": 75000
    },
    "411122013": {
        "nombre": "CAMISA SOLER M/C LINO",
        "precio": 77500
    },
    "411124021": {
        "nombre": "CAMISA SOLER CUELLO ITALIANO RAYAS S/BOLSILLO",
        "precio": 80500
    },
    "411124023": {
        "nombre": "CAMISA SOLER POPLIN M/L C CINTA",
        "precio": 1840
    },
=======
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "313128002": {
        "nombre": "ROMPEVIENTO FUNES HOMBRE",
        "precio": 6870
    },
    "312533000": {
        "nombre": "PANTALÓN AVENTURERO HOMBRE",
        "precio": 1990
    },
    "312106000": {
        "nombre": "PANTALÓN PAMPA H. SUPPLEX",
        "precio": 1650
    },
    "311108004": {
        "nombre": "CAMPERA POLAR SMIL FIT",
        "precio": 3380
    },
    "312533000": {
        "nombre": "PANTALÓN AVENTURERO HOMBRE",
        "precio": 1990
    },
    "311142003": {
        "nombre": "CAMISA CONDOR HOMBRE SUBLIMADA",
        "precio": 1450
    },
    "311152001": {
        "nombre": "CAMISA CHALTEN HOMBRE MINIRIPSTOP",
        "precio": 141700
    },
<<<<<<< HEAD
=======
    "311106002": {
        "nombre": "CAMISA CHALTEN - PROMO",
        "precio": 12380
    },
    "311106004": {
        "nombre": "BUZO MEDIO CIERRE HOMBRE",
        "precio": 1370
    },
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "412106000": {
        "nombre": "SHORT DE BAÑO ATUEL H.",
        "precio": 2400
    },
    "412106001": {
        "nombre": "SHORT DE BAÑO CORRIENTES H.",
        "precio": 2400
    },
<<<<<<< HEAD
    "811101003": {
        "nombre": "CAMISOLA PIRQUI M.",
        "precio": 1060
=======
    "811122081": {
        "nombre": "VESTIDO MONTE CAMISERO FANTASIA",
        "precio": 3880
    },
    "811122083": {
        "nombre": "VESTIDO MONTE CAMISERO FANTASIA",
        "precio": 0
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "811122036": {
        "nombre": "MUSCULOSA CHABAS BRODERIE",
        "precio": 1250
    },
    "811122037": {
        "nombre": "VESTIDO PALACIO CAMISERO",
        "precio": 3880
    },
    "811122051": {
        "nombre": "LAMARQUE CUELLO REDONDO COMBINADA",
        "precio": 8900
    },
    "811122068": {
        "nombre": "REMERA CON VOLADOS LATERALES",
        "precio": 2350
    },
<<<<<<< HEAD
    "811122081": {
        "nombre": "VESTIDO MONTE CAMISERO FANTASIA",
        "precio": 3880
    },
    "811122083": {
        "nombre": "VESTIDO MONTE CAMISERO FANTASIA",
        "precio": 0
=======
    "811122051": {
        "nombre": "LAMARQUE CUELLO REDONDO COMBINADA",
        "precio": 8900
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "811124025": {
        "nombre": "VESTIDO CURUPAY VOLADOS",
        "precio": 2615
    },
<<<<<<< HEAD
=======
    "811101003": {
        "nombre": "CAMISOLA PIRQUI M.",
        "precio": 1060
    },
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "811106039": {
        "nombre": "REMERA CRESPO",
        "precio": 8900
    },
    "811106041": {
        "nombre": "VESTIDO PLISADO",
        "precio": 45000
    },
    "811106042": {
        "nombre": "REMERA COMBINADA LUNARES",
        "precio": 8900
    },
    "811106043": {
        "nombre": "BUZO CONJUNTO BABUCHA",
        "precio": 4730
    },
    "811106044": {
        "nombre": "POLERA CARDO",
        "precio": 2350
    },
    "811106045": {
        "nombre": "SWEATER NOGOYA",
        "precio": 2960
    },
    "811106046": {
        "nombre": "REMERA DIAMANTE",
        "precio": 2380
    },
    "811106049": {
        "nombre": "PONCHO LARGO",
        "precio": 95000
    },
    "811106056": {
        "nombre": "VESTIDO MONTECARLO",
        "precio": 13890
    },
    "811106022": {
        "nombre": "PARERA NUEVA COMBINADA",
        "precio": 1310
    },
    "811106023": {
        "nombre": "LAMARQUE CON BORDADO",
        "precio": 13920
    },
    "811106027": {
        "nombre": "VESTIDO POLO CAMISERO LARGO",
        "precio": 24390
    },
<<<<<<< HEAD
=======
    "811104011": {
        "nombre": "SACO RECREO JEAN",
        "precio": 3900
    },
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "712533000": {
        "nombre": "PANTALÓN AVENTURA MUJER",
        "precio": 1310
    },
<<<<<<< HEAD
    "712128000": {
        "nombre": "CALZA DEPORTIVA",
        "precio": 1500
    },
    "712128001": {
        "nombre": "SHORT DEPORTIVO",
        "precio": 620
    },
=======
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "711537000": {
        "nombre": "CAMPERA PLUSH",
        "precio": 920
    },
    "712106004": {
        "nombre": "CALZA TERMICA",
        "precio": 990
    },
    "712106005": {
        "nombre": "CALZA DEPORTIVA RAWSON MUJER",
        "precio": 990
    },
<<<<<<< HEAD
=======
    "712128000": {
        "nombre": "CALZA DEPORTIVA",
        "precio": 1500
    },
    "712128001": {
        "nombre": "SHORT DEPORTIVO",
        "precio": 620
    },
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "711142003": {
        "nombre": "CAMISA RECLUS MUJER SUBLIMADA",
        "precio": 1450
    },
<<<<<<< HEAD
=======
    "711106001": {
        "nombre": "CAMISA PAMPA M. M/C 2BOLS. SUPPLEX",
        "precio": 1000
    },
    "711106002": {
        "nombre": "CAMISA RECLUS MUJER LISA",
        "precio": 1350
    },
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "711128000": {
        "nombre": "MUSCULOSA DEPORTIVA",
        "precio": 665
    },
    "711128001": {
        "nombre": "MUSCULOSA MESH",
        "precio": 1100
    },
    "711128002": {
        "nombre": "TOP DEPORTIVO",
        "precio": 500
    },
    "711128003": {
        "nombre": "CAMPERA DEPORTIVA",
        "precio": 1130
    },
<<<<<<< HEAD
    "711106001": {
        "nombre": "CAMISA PAMPA M. M/C 2BOLS. SUPPLEX",
        "precio": 1000
    },
    "711106002": {
        "nombre": "CAMISA RECLUS MUJER LISA",
        "precio": 1350
    },
    "811148005": {
        "nombre": "REMERA CAFFERATA COMBINADA",
        "precio": 710
    },
    "811142000": {
        "nombre": "REMERA AMPLIA DOBLE",
        "precio": 12840
    },
    "811142001": {
        "nombre": "POLERA ALCATRAZ",
        "precio": 2650
    },
    "811148013": {
        "nombre": "TUNICA CHAÑAR",
        "precio": 910
    },
    "811148014": {
        "nombre": "VESTIDO CULULU CON MANGAS",
        "precio": 2615
    },
    "811148015": {
        "nombre": "VESTIDO FRONTERA BRETELES",
        "precio": 1700
    },
=======
    "811151002": {
        "nombre": "VESTIDO LAS HERAS",
        "precio": 2615
    },
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "811147003": {
        "nombre": "VESTIDO YATAY",
        "precio": 8990
    },
    "811149000": {
        "nombre": "MUSCULOSA LAS GARCITAS PLUMETI",
        "precio": 750
    },
    "811166013": {
        "nombre": "PARERA DEPORTIVA CON TIRA",
        "precio": 1590
    },
    "811166014": {
        "nombre": "REMERA CLOE MANGA CORTA",
        "precio": 1365
    },
    "811166015": {
        "nombre": "REMERON PALERMO CON ENCAJE",
        "precio": 2300
    },
<<<<<<< HEAD
    "811153001": {
        "nombre": "REMERA PARERA RAYADA",
        "precio": 900
=======
    "811167008": {
        "nombre": "MUSCULOSA ARATA DE CREPPE",
        "precio": 1600
    },
    "811168000": {
        "nombre": "REMERON COLMENA FLAME",
        "precio": 1850
    },
    "811148013": {
        "nombre": "TUNICA CHAÑAR",
        "precio": 910
    },
    "811148014": {
        "nombre": "VESTIDO CULULU CON MANGAS",
        "precio": 2615
    },
    "811148015": {
        "nombre": "VESTIDO FRONTERA BRETELES",
        "precio": 1700
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "811135004": {
        "nombre": "SACO TOBA TEJIDO",
        "precio": 2500
    },
<<<<<<< HEAD
    "811533000": {
        "nombre": "MUSCULOSA  TOTORA",
        "precio": 4230
    },
    "811151002": {
        "nombre": "VESTIDO LAS HERAS",
        "precio": 2615
=======
    "811153001": {
        "nombre": "REMERA PARERA RAYADA",
        "precio": 900
    },
    "811148005": {
        "nombre": "REMERA CAFFERATA COMBINADA",
        "precio": 710
    },
    "811142000": {
        "nombre": "REMERA AMPLIA DOBLE",
        "precio": 12840
    },
    "811142001": {
        "nombre": "POLERA ALCATRAZ",
        "precio": 2650
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "811508000": {
        "nombre": "MUSCULOSA MARMOL BASICA MODAL",
        "precio": 910
<<<<<<< HEAD
    },
    "411124022": {
        "nombre": "CAMISA SOLER CUELLO ITALIANO CUADROS S/BOLSILLO",
        "precio": 80500
    },
    "811104011": {
        "nombre": "SACO RECREO JEAN",
        "precio": 3900
    },
    "811106011": {
        "nombre": "SWEATER CRUZADO",
        "precio": 12900
=======
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "811106012": {
        "nombre": "BUZO LAS CALAS",
        "precio": 1850
    },
    "811106013": {
        "nombre": "SACO LARGO TEJIDO",
        "precio": 2650
    },
<<<<<<< HEAD
=======
    "811106011": {
        "nombre": "SWEATER CRUZADO",
        "precio": 12900
    },
    "811106014": {
        "nombre": "BUZO ORQUIDEAS",
        "precio": 2160
    },
    "811106017": {
        "nombre": "BUZO LANILLA",
        "precio": 1590
    },
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "811508001": {
        "nombre": "REMERA PARERA M-C",
        "precio": 735
    },
    "811508002": {
        "nombre": "REMERA LA PLATA COMBINADA",
        "precio": 1630
    },
    "811508003": {
        "nombre": "VESTIDO REGIONAL COMBINADO",
        "precio": 2615
    },
    "811508004": {
        "nombre": "VESTIDO LAS AMERICAS",
        "precio": 2615
    },
    "811167008": {
        "nombre": "MUSCULOSA ARATA DE CREPPE",
        "precio": 1600
    },
    "811168000": {
        "nombre": "REMERON COLMENA FLAME",
        "precio": 1850
    },
    "811511000": {
        "nombre": "MUSCULOSA MARMOL TIRA ANCHA",
        "precio": 1850
    },
    "811511001": {
        "nombre": "MUSCULOSA ALVEAR HILO DE SEDA",
        "precio": 1850
    },
    "811511002": {
        "nombre": "VESTIDO LA PERLA HILO DE SEDA",
        "precio": 11900
    },
<<<<<<< HEAD
=======
    "811533000": {
        "nombre": "MUSCULOSA  TOTORA",
        "precio": 4230
    },
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "811543000": {
        "nombre": "VESTIDO OLIVEROS CON BOLSILLOS",
        "precio": 1890
    },
    "811514102": {
        "nombre": "BUZO LAS ROSAS MANGA CORTA",
        "precio": 1195
    },
    "811514103": {
        "nombre": "BUZO LOS LIRIOS",
        "precio": 12900
<<<<<<< HEAD
    },
    "812106000": {
        "nombre": "PANTALÓN CHIMPAY TIRAS",
        "precio": 2390
    },
    "812106001": {
        "nombre": "BABUCHA LANILLA CLAVERO",
        "precio": 39000
    },
    "812106002": {
        "nombre": "CALZA LISA CINCO SALTOS",
        "precio": 3200
    },
    "812106003": {
        "nombre": "CALZA MONTE BUEY",
        "precio": 7900
    },
    "812106004": {
        "nombre": "PANTALÓN LOS CONDORES",
        "precio": 9900
    },
    "812106007": {
        "nombre": "PANTALÓN PICO",
        "precio": 53900
    },
    "811106021": {
        "nombre": "BLUSA LOTO",
        "precio": 14900
    },
    "811106014": {
        "nombre": "BUZO ORQUIDEAS",
        "precio": 2160
    },
    "811106017": {
        "nombre": "BUZO LANILLA",
        "precio": 1590
    },
    "812106008": {
        "nombre": "PANTALÓN CRISANTEMO",
        "precio": 6900
    },
    "812124000": {
        "nombre": "SHORT CARNAVAL",
        "precio": 2385
=======
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "812533001": {
        "nombre": "BABUCHA ALPACA",
        "precio": 3400
    },
    "812533002": {
        "nombre": "MONO LEZAMA LARGO",
        "precio": 2200
    },
<<<<<<< HEAD
    "812543000": {
        "nombre": "PANTALÓN CORDILLERO RAYADO",
        "precio": 1310
    },
    "912106005": {
        "nombre": "CALZA DEPORTIVA CHACA NIÑO",
        "precio": 1090
    },
=======
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "813106012": {
        "nombre": "CAMPERA  ALTA GRACIA TIRAS",
        "precio": 1140
    },
    "813106013": {
        "nombre": "CAMPERA BUSTAMANTE CRUZADA",
        "precio": 4600
    },
    "813106014": {
        "nombre": "CAMPERA BOMBER MENUCOS",
        "precio": 3450
    },
<<<<<<< HEAD
    "811122328": {
        "nombre": "CAPA TRIGAL",
        "precio": 79000
    },
    "811122329": {
        "nombre": "SWEATER FELIPA",
        "precio": 80500
    },
    "811122330": {
        "nombre": "REMERA FELIPA",
        "precio": 75500
    },
    "U41106005": {
        "nombre": "PILUSO AVENTURA",
        "precio": 25000
=======
    "812543000": {
        "nombre": "PANTALÓN CORDILLERO RAYADO",
        "precio": 1310
    },
    "812106000": {
        "nombre": "PANTALÓN CHIMPAY TIRAS",
        "precio": 2390
    },
    "812106001": {
        "nombre": "BABUCHA LANILLA CLAVERO",
        "precio": 39000
    },
    "812106002": {
        "nombre": "CALZA LISA CINCO SALTOS",
        "precio": 3200
    },
    "812106003": {
        "nombre": "CALZA MONTE BUEY",
        "precio": 7900
    },
    "812106004": {
        "nombre": "PANTALÓN LOS CONDORES",
        "precio": 9900
    },
    "812106007": {
        "nombre": "PANTALÓN PICO",
        "precio": 53900
    },
    "811106021": {
        "nombre": "BLUSA LOTO",
        "precio": 14900
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "812106009": {
        "nombre": "CALZA CLAVEL",
        "precio": 2990
    },
    "812106010": {
        "nombre": "PANTALÓN CORDILLERO",
        "precio": 3400
    },
    "812106014": {
        "nombre": "KIMONO MONTE",
        "precio": 2590
    },
    "812106016": {
        "nombre": "PANTALÓN ANCHO CON TIRA",
        "precio": 15900
    },
    "812106018": {
        "nombre": "PANTALÓN MORLEY ANCHO",
        "precio": 4900
    },
<<<<<<< HEAD
    "842135004": {
        "nombre": "PASHMINA A CUADROS",
        "precio": 30500
    },
    "845122006": {
        "nombre": "BOLSA DE LIENZO ESTAMPADA",
        "precio": 13500
    },
    "943135000": {
        "nombre": "GUANTE TEJIDO INFANTIL",
        "precio": 6500
    },
    "U42106001": {
        "nombre": "CUELLO MICROPOLAR DEPORTIVO",
        "precio": 13500
    },
    "U43135001": {
        "nombre": "GUANTE TEJIDO",
        "precio": 7500
    },
    "U41106006": {
        "nombre": "PILUSO PLEGABLE",
        "precio": 33500
    },
    "U41106007": {
        "nombre": "GORRA CUBRE NUCA",
        "precio": 33500
    },
    "941122005": {
        "nombre": "AUSTRALIANO INFANTIL",
        "precio": 15000
    },
    "842106020": {
        "nombre": "PAÑUELO LUNARES",
        "precio": 23000
    },
    "842106021": {
        "nombre": "PAÑUELO FLOR DE LIS",
        "precio": 23000
    },
    "U42106002": {
        "nombre": "PAÑUELO LISO",
        "precio": 23000
    },
    "U41122004": {
        "nombre": "SOMBRERO AUSTRALIANO CON CORDÓN REGULABLE",
        "precio": 23000
    },
    "411122250": {
        "nombre": "CARDIGAN ANTONIO",
        "precio": 77500
    },
    "411122251": {
        "nombre": "SWEATER PATRICIO",
        "precio": 76500
    },
    "411122252": {
        "nombre": "MEDIO CIERRE ALEJO",
        "precio": 79500
    },
    "441106011": {
        "nombre": "BOINA | RAFIA",
        "precio": 19500
    },
    "441543000": {
        "nombre": "GORRA INGLESA | LINO",
        "precio": 29000
    },
    "842122002": {
        "nombre": "PAÑUELO PATAGONIA SALVAJE",
        "precio": 25000
    },
    "U01106000": {
        "nombre": "BOLSA DE LIENZO Nº1",
        "precio": 5600
    },
    "U01106001": {
        "nombre": "BOLSA DE LIENZO Nº2",
        "precio": 5800
    },
    "U01106002": {
        "nombre": "BOLSA DE LIENZO Nº3",
        "precio": 6800
    },
    "U01106003": {
        "nombre": "BOLSA DE LIENZO Nº4",
        "precio": 7200
    },
    "U01122000": {
        "nombre": "TOTE GINA",
        "precio": 39500
    },
    "U01122001": {
        "nombre": "TOTE GINA",
        "precio": 55900
    },
    "U41135002": {
        "nombre": "GORRO CALAFATE",
        "precio": 9600
    },
    "U41135003": {
        "nombre": "GORRO CORDILLERA",
        "precio": 10000
    },
    "U41135004": {
        "nombre": "GORRO GLACIAR",
        "precio": 10500
    },
    "U41135005": {
        "nombre": "GORRO LENGA",
        "precio": 11500
=======
    "843135000": {
        "nombre": "GUANTE DE MUJER",
        "precio": 6000
    },
    "911122212": {
        "nombre": "SWEATER MAREA",
        "precio": 42000
    },
    "911122213": {
        "nombre": "CARDIGAN CUMBRE",
        "precio": 45000
    },
    "911122214": {
        "nombre": "CARDIGAN BOSQUE",
        "precio": 45000
    },
    "911135000": {
        "nombre": "SWEATER ESCOLOAR ESCOTE V",
        "precio": 36500
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "911135001": {
        "nombre": "CARDIGAN ESCOLAR",
        "precio": 43500
    },
    "900111101": {
        "nombre": "GORRA BASICA METEGOL-PAMPERO",
        "precio": 90
    },
<<<<<<< HEAD
    "811122311": {
        "nombre": "MUSCULOSA IGNACIA",
        "precio": 73000
    },
    "811122313": {
        "nombre": "SWAETER ANA",
        "precio": 71000
    },
    "911122310": {
        "nombre": "SWEATER AMATISTA",
        "precio": 45000
    },
    "U42173000": {
        "nombre": "BUFANDA GUARDA",
        "precio": 5810
    },
    "U41106001": {
        "nombre": "PILUSO CROCHET",
        "precio": 28500
    },
    "U41106002": {
        "nombre": "SOMBRERO CAZADOR TAPANUCA",
        "precio": 29000
    },
    "U41171000": {
        "nombre": "SOMBRERO COWBOY",
        "precio": 5990
=======
    "843171000": {
        "nombre": "CANASTA PLAYA GRANDE NATURAL",
        "precio": 1000
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "843171001": {
        "nombre": "CANASTA PLAYA GRANDE COLOR",
        "precio": 1105
    },
    "843171002": {
        "nombre": "CANASTA PLAYA CHICA NATURAL",
        "precio": 700
    },
<<<<<<< HEAD
=======
    "843171003": {
        "nombre": "CANASTA PICNIC MANIJA MARRÓN",
        "precio": 1105
    },
    "843173000": {
        "nombre": "BOLSA ECOLÓGICA ESTAMPADA",
        "precio": 240
    },
    "843173008": {
        "nombre": "GUANTE CHENILLE",
        "precio": 10000
    },
    "842160001": {
        "nombre": "PASHMINA CASHMIRE",
        "precio": 795
    },
    "842166002": {
        "nombre": "PASHMINA LISA",
        "precio": 2880
    },
    "842173007": {
        "nombre": "PASHMINA LISA",
        "precio": 17600
    },
    "812124000": {
        "nombre": "SHORT CARNAVAL",
        "precio": 2385
    },
    "912106005": {
        "nombre": "CALZA DEPORTIVA CHACA NIÑO",
        "precio": 1090
    },
    "911122308": {
        "nombre": "SWEATER BAMBU",
        "precio": 45000
    },
    "911122309": {
        "nombre": "CARDIGAN ARENA",
        "precio": 45000
    },
    "941101000": {
        "nombre": "GORRA GABARDINA INFANTIL",
        "precio": 725
    },
    "941106000": {
        "nombre": "GORRO ROCKY INFANTIL",
        "precio": 8000
    },
    "941106001": {
        "nombre": "PILUSO INFANTIL",
        "precio": 690
    },
    "941106002": {
        "nombre": "CAZADORA INFANTIL",
        "precio": 17800
    },
    "842173008": {
        "nombre": "BUFANDA LANA PREMIUM A RAYAS Y LISA",
        "precio": 1820
    },
    "842173009": {
        "nombre": "BUFANDON",
        "precio": 20160
    },
    "842106017": {
        "nombre": "PAÑUELO ESTAMPADO",
        "precio": 19500
    },
    "842122001": {
        "nombre": "PASHMINA HILO CUADROS",
        "precio": 690
    },
    "842135000": {
        "nombre": "BUFANDA CHENILLE",
        "precio": 3600
    },
    "842135001": {
        "nombre": "BUFANDA NAO",
        "precio": 3360
    },
    "842135002": {
        "nombre": "RUANA DE INVIERNO",
        "precio": 48000
    },
    "842135003": {
        "nombre": "MANTA ELISA",
        "precio": 49990
    },
    "812106008": {
        "nombre": "PANTALÓN CRISANTEMO",
        "precio": 6900
    },
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "841127000": {
        "nombre": "SOMBRERO PARISINO FIELTRO M.",
        "precio": 900
    },
    "841135000": {
        "nombre": "GORRO JASPEADO POMPON",
        "precio": 10800
    },
    "841135001": {
        "nombre": "TURBANTE",
        "precio": 1620
    },
    "841143000": {
        "nombre": "GORRA CAP DE PAÑO",
        "precio": 16100
    },
    "841545006": {
        "nombre": "SOMBRERO PROMOCION",
        "precio": 10100
    },
    "841545007": {
        "nombre": "SOMBRERO DE RAFIA FEMENINO",
        "precio": 15000
    },
    "842106001": {
        "nombre": "PAÑUELO LISO",
        "precio": 19500
    },
    "842106002": {
        "nombre": "PASHMINA CHENIL",
        "precio": 999
    },
    "842106003": {
        "nombre": "PASHMINA ESCOCESA",
        "precio": 17600
    },
    "842106005": {
        "nombre": "CUELLO TEJIDO SIMPLE",
        "precio": 10200
    },
    "842106006": {
        "nombre": "PAÑUELO ESTAMPADO LUNARES",
        "precio": 390
    },
    "842106007": {
        "nombre": "PASHMINA LISA BI COLOR",
        "precio": 650
    },
    "842106008": {
        "nombre": "PASHMINA VERANO",
        "precio": 15600
    },
    "842106009": {
        "nombre": "PANUELO ESTAMPADO",
        "precio": 990
    },
    "842106010": {
        "nombre": "PAÑUELO PUNTOS",
        "precio": 2990
    },
    "842106011": {
        "nombre": "PAÑUELO MANCHAS",
        "precio": 2990
    },
    "842106013": {
        "nombre": "RUANA CON DETALLE",
        "precio": 45000
    },
    "841106000": {
        "nombre": "GORRO CON TRENZA MUJER",
        "precio": 480
    },
    "841106001": {
        "nombre": "CAPELINA FEMENINA",
        "precio": 10100
    },
<<<<<<< HEAD
    "842160001": {
        "nombre": "PASHMINA CASHMIRE",
        "precio": 795
    },
    "842166002": {
        "nombre": "PASHMINA LISA",
        "precio": 2880
    },
    "842135000": {
        "nombre": "BUFANDA CHENILLE",
        "precio": 3600
    },
    "842135001": {
        "nombre": "BUFANDA NAO",
        "precio": 3360
    },
    "842135002": {
        "nombre": "RUANA DE INVIERNO",
        "precio": 48000
    },
    "842135003": {
        "nombre": "MANTA ELISA",
        "precio": 49990
    },
    "842173008": {
        "nombre": "BUFANDA LANA PREMIUM A RAYAS Y LISA",
        "precio": 1820
    },
    "842173009": {
        "nombre": "BUFANDON",
        "precio": 20160
    },
    "843171000": {
        "nombre": "CANASTA PLAYA GRANDE NATURAL",
        "precio": 1000
    },
    "843171001": {
        "nombre": "CANASTA PLAYA GRANDE COLOR",
        "precio": 1105
    },
    "843171002": {
        "nombre": "CANASTA PLAYA CHICA NATURAL",
        "precio": 700
    },
    "843171003": {
        "nombre": "CANASTA PICNIC MANIJA MARRÓN",
        "precio": 1105
    },
    "843173000": {
        "nombre": "BOLSA ECOLÓGICA ESTAMPADA",
        "precio": 240
    },
    "843173008": {
        "nombre": "GUANTE CHENILLE",
        "precio": 10000
    },
=======
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "845545007": {
        "nombre": "MANTA PARA LA PLAYA",
        "precio": 21100
    },
    "845106000": {
        "nombre": "RUANA",
        "precio": 6990
    },
    "845122001": {
        "nombre": "JUEGO TUALLON Y TOALLA",
        "precio": 5280
    },
<<<<<<< HEAD
    "900111101": {
        "nombre": "GORRA BASICA METEGOL-PAMPERO",
        "precio": 90
    },
    "941101000": {
        "nombre": "GORRA GABARDINA INFANTIL",
        "precio": 725
    },
    "941106000": {
        "nombre": "GORRO ROCKY INFANTIL",
        "precio": 8000
    },
    "842106017": {
        "nombre": "PAÑUELO ESTAMPADO",
        "precio": 19500
    },
    "843135000": {
        "nombre": "GUANTE DE MUJER",
        "precio": 6000
    },
    "842173007": {
        "nombre": "PASHMINA LISA",
        "precio": 17600
    },
    "911122308": {
        "nombre": "SWEATER BAMBU",
        "precio": 45000
    },
    "911122309": {
        "nombre": "CARDIGAN ARENA",
        "precio": 45000
    },
    "911135000": {
        "nombre": "SWEATER ESCOLOAR ESCOTE V",
        "precio": 36500
    },
    "911135001": {
        "nombre": "CARDIGAN ESCOLAR",
        "precio": 43500
    },
    "911122212": {
        "nombre": "SWEATER MAREA",
        "precio": 42000
    },
    "911122213": {
        "nombre": "CARDIGAN CUMBRE",
        "precio": 45000
    },
    "911122214": {
        "nombre": "CARDIGAN BOSQUE",
        "precio": 45000
    },
=======
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "811540009": {
        "nombre": "SWEATER HIGO",
        "precio": 99990
    },
    "811514110": {
        "nombre": "SWEATER LINK",
        "precio": 36920
    },
    "811514111": {
        "nombre": "SWEATER ROSA",
        "precio": 43000
    },
    "811514112": {
        "nombre": "SWEATER POLY",
        "precio": 57930
    },
<<<<<<< HEAD
    "941106001": {
        "nombre": "PILUSO INFANTIL",
        "precio": 690
    },
    "941106002": {
        "nombre": "CAZADORA INFANTIL",
        "precio": 17800
=======
    "842106015": {
        "nombre": "PAÑUELO BIANCA",
        "precio": 18000
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "811514113": {
        "nombre": "SWEATER TERE",
        "precio": 69200
    },
    "811514114": {
        "nombre": "POLERA NAO",
        "precio": 37930
    },
    "811521003": {
        "nombre": "MUSCULOSA BRISA",
        "precio": 68000
    },
    "811521004": {
        "nombre": "CARDIGAN MIEL",
        "precio": 95000
    },
    "811521005": {
        "nombre": "SWEATER CANELA",
        "precio": 95000
    },
    "811521006": {
        "nombre": "SWEATER NIEVES",
        "precio": 93000
    },
    "811521007": {
        "nombre": "SWEATER CARDAMOMO",
        "precio": 95500
    },
    "811520130": {
        "nombre": "SWEATER REX",
        "precio": 79000
    },
    "811520131": {
        "nombre": "POLERA AMBAR",
        "precio": 95000
    },
    "811520132": {
        "nombre": "POLERA CANELÓN",
        "precio": 76000
    },
    "811520133": {
        "nombre": "SWEATER DALIA",
        "precio": 76600
    },
    "811520135": {
        "nombre": "SWEATER IRIS",
        "precio": 92000
    },
    "811520136": {
        "nombre": "REMERA POLY",
        "precio": 71600
    },
<<<<<<< HEAD
    "811122287": {
        "nombre": "SWEATER MAGNOLIA",
        "precio": 80000
=======
    "811122306": {
        "nombre": "MUSCULOSA ISABEL",
        "precio": 71000
    },
    "811520134": {
        "nombre": "CARDIGAN JANNA",
        "precio": 69400
    },
    "811122307": {
        "nombre": "SWEATER ANTONIA",
        "precio": 64000
    },
    "811122310": {
        "nombre": "REMERA CELINA",
        "precio": 73500
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "811173000": {
        "nombre": "PONCHO SARA",
        "precio": 13450
    },
    "811173001": {
        "nombre": "RUANA VERANO",
        "precio": 40300
    },
<<<<<<< HEAD
    "811135021": {
        "nombre": "SWEATER SALVIA",
        "precio": 62000
=======
    "944160000": {
        "nombre": "FAJA NIÑOS",
        "precio": 230
    },
    "944122000": {
        "nombre": "FAJA INFANTIL ARGENTINA",
        "precio": 2140
    },
    "944122001": {
        "nombre": "FAJA INFANTIL GUARDA COMBINADA",
        "precio": 900
    },
    "943160003": {
        "nombre": "GUANTES MAGICOS BEBE",
        "precio": 680
    },
    "943160004": {
        "nombre": "GUANTE MAGICO INFANTIL",
        "precio": 5500
    },
    "941135000": {
        "nombre": "GORRO TRENZADO INFANTIL",
        "precio": 8000
    },
    "941141000": {
        "nombre": "GORRO OSITO",
        "precio": 1980
    },
    "941141001": {
        "nombre": "GORRO TIRAS INFANTIL",
        "precio": 1980
    },
    "941545000": {
        "nombre": "PILUSO INFANTIL (CON PROTECTOR DE SOL)",
        "precio": 12900
    },
    "941545001": {
        "nombre": "GORRA GABARDINA INFANTIL",
        "precio": 18200
    },
    "942141000": {
        "nombre": "BUFANDA LISA",
        "precio": 18500
    },
    "941122001": {
        "nombre": "BOINA VASCA HILO INFANTIL GUARDA",
        "precio": 590
    },
    "845122005": {
        "nombre": "BOLSO Y MANTA PLAYERO",
        "precio": 71800
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "943160003": {
        "nombre": "GUANTES MAGICOS BEBE",
        "precio": 680
    },
    "943160004": {
        "nombre": "GUANTE MAGICO INFANTIL",
        "precio": 5500
    },
<<<<<<< HEAD
    "944160000": {
        "nombre": "FAJA NIÑOS",
        "precio": 230
    },
    "944122000": {
        "nombre": "FAJA INFANTIL ARGENTINA",
        "precio": 2140
    },
    "944122001": {
        "nombre": "FAJA INFANTIL GUARDA COMBINADA",
        "precio": 900
    },
    "941545000": {
        "nombre": "PILUSO INFANTIL (CON PROTECTOR DE SOL)",
        "precio": 12900
    },
    "941545001": {
        "nombre": "GORRA GABARDINA INFANTIL",
        "precio": 18200
    },
    "942141000": {
        "nombre": "BUFANDA LISA",
        "precio": 18500
    },
    "811520134": {
        "nombre": "CARDIGAN JANNA",
        "precio": 69400
    },
    "941141000": {
        "nombre": "GORRO OSITO",
        "precio": 1980
    },
    "941141001": {
        "nombre": "GORRO TIRAS INFANTIL",
        "precio": 1980
    },
    "941122001": {
        "nombre": "BOINA VASCA HILO INFANTIL GUARDA",
        "precio": 590
    },
    "845122005": {
        "nombre": "BOLSO Y MANTA PLAYERO",
        "precio": 71800
    },
=======
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "641173003": {
        "nombre": "SOMBRERO PROMOCIÓN PLAYA",
        "precio": 2960
    },
    "811106252": {
        "nombre": "MUSCULOSA FRIDA LUREX",
        "precio": 47800
    },
<<<<<<< HEAD
    "943106000": {
        "nombre": "GUANTE SIMPLE INFANTIL",
        "precio": 8800
    },
    "941135000": {
        "nombre": "GORRO TRENZADO INFANTIL",
        "precio": 8000
    },
    "811122306": {
        "nombre": "MUSCULOSA ISABEL",
        "precio": 71000
    },
    "811122307": {
        "nombre": "SWEATER ANTONIA",
        "precio": 64000
    },
    "811122310": {
        "nombre": "REMERA CELINA",
        "precio": 73500
=======
    "811135021": {
        "nombre": "SWEATER SALVIA",
        "precio": 62000
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "811122252": {
        "nombre": "MUSCULOSA ALICIA",
        "precio": 64600
    },
    "811122253": {
        "nombre": "MUSCULOSA GALIA",
        "precio": 71000
    },
    "811122254": {
        "nombre": "MUSCULOSA CASANDRA",
        "precio": 42900
    },
    "811122255": {
        "nombre": "VESTIDO ELINA",
        "precio": 59700
    },
<<<<<<< HEAD
    "811122091": {
        "nombre": "KIMONO",
        "precio": 27900
=======
    "943106000": {
        "nombre": "GUANTE SIMPLE INFANTIL",
        "precio": 8800
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "811122256": {
        "nombre": "MUSCULOSA FRIDA LISA",
        "precio": 45400
    },
    "811122257": {
        "nombre": "SACO DELIA",
        "precio": 81400
    },
    "811122258": {
        "nombre": "SWEATER FRANCISCA",
        "precio": 55200
    },
    "811122287": {
        "nombre": "SWEATER MAGNOLIA",
        "precio": 80000
    },
    "811122091": {
        "nombre": "KIMONO",
        "precio": 27900
    },
    "811122223": {
        "nombre": "SWEATER FLECOS",
        "precio": 41300
    },
    "811122224": {
        "nombre": "SWEATER GUIDA",
        "precio": 34800
    },
    "811122225": {
        "nombre": "SWEATER BATIK",
        "precio": 40800
    },
    "411514104": {
        "nombre": "CAMPERA JOSE",
        "precio": 99990
    },
    "411514105": {
        "nombre": "SWEATER BRANDON",
        "precio": 91000
    },
    "411514106": {
        "nombre": "SWEATER KAY",
        "precio": 78000
    },
    "411540002": {
        "nombre": "SWEATER GEONA",
        "precio": 87900
    },
    "411540003": {
        "nombre": "SWEATER EL TALA",
        "precio": 87900
    },
    "411540004": {
        "nombre": "SWEATER LA HORNILLA",
        "precio": 69400
    },
    "411122186": {
        "nombre": "SWEATER LOS CHORRILLOS",
        "precio": 56400
    },
    "411520000": {
        "nombre": "SWEATER FELICIANO",
        "precio": 73500
    },
    "411520001": {
        "nombre": "SWEATER LAS TAZANAS",
        "precio": 103200
    },
    "411520002": {
        "nombre": "CAMPERA ITAMBAÉ",
        "precio": 111000
    },
    "442163000": {
        "nombre": "PASA PAÑUELO METAL",
        "precio": 160
    },
    "442108000": {
        "nombre": "CUELLO POLAR DOBLE",
        "precio": 12000
    },
    "442108001": {
        "nombre": "BUFANDA POLAR",
        "precio": 1520
    },
    "442110128": {
        "nombre": "PAÑUELO LISO MICROFIBRA",
        "precio": 502
    },
<<<<<<< HEAD
    "441173006": {
        "nombre": "GORRA CHAPLIN (LISA)",
        "precio": 20000
    },
    "441173104": {
        "nombre": "GORRO PAMPERO CON APLIQUE",
        "precio": 7450
=======
    "442173002": {
        "nombre": "BUFANDA ESCOCESA",
        "precio": 18500
    },
    "442173003": {
        "nombre": "BUFANDA ESPIGA",
        "precio": 19700
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "441545000": {
        "nombre": "AUSTRALIANO INFANTIL",
        "precio": 13000
    },
    "441545001": {
        "nombre": "PILUSO ADULTOS",
        "precio": 13100
    },
    "441545003": {
        "nombre": "SOMBRERO PLAYA CINTA HOMBRE",
        "precio": 10100
    },
    "442106002": {
        "nombre": "PAÑUELO REGIONAL HOMBRE MOTIVO CABALLO",
        "precio": 3480
    },
    "442106003": {
        "nombre": "PAÑUELO REGIONAL HOMBRE MOTIVO GUARDA",
        "precio": 3480
    },
    "442106004": {
        "nombre": "PAÑUELO REGIONAL HOMBRE MOTIVO GUARDA 2",
        "precio": 1350
    },
<<<<<<< HEAD
    "445545000": {
        "nombre": "CUENTA GANADO",
        "precio": 3360
    },
    "445545001": {
        "nombre": "CUENTA GANADO PREMIUM 3",
        "precio": 8500
    },
    "445545002": {
        "nombre": "CUENTA GANADO",
        "precio": 5720
    },
    "443106000": {
        "nombre": "GUANTE SIMPLE ADULTO",
        "precio": 8500
    },
    "441545002": {
        "nombre": "GORRA TRABAJO CAMPO",
        "precio": 1950
    },
    "442173002": {
        "nombre": "BUFANDA ESCOCESA",
        "precio": 18500
    },
    "442173003": {
        "nombre": "BUFANDA ESPIGA",
        "precio": 19700
=======
    "441173006": {
        "nombre": "GORRA CHAPLIN (LISA)",
        "precio": 20000
    },
    "441173104": {
        "nombre": "GORRO PAMPERO CON APLIQUE",
        "precio": 7450
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "441101002": {
        "nombre": "GORRA GABARDINA",
        "precio": 14600
    },
    "441101003": {
        "nombre": "GORRA INGLESA DE GABARDINA",
        "precio": 22000
    },
    "441101004": {
        "nombre": "GORRA BORDADA GABARDINA PAMPERO",
        "precio": 1080
    },
    "441106002": {
        "nombre": "PILUSO",
        "precio": 1050
    },
    "441106003": {
        "nombre": "GORRO ROCKY ADULTO",
        "precio": 7500
    },
    "441106004": {
        "nombre": "SOMBRERO JACINTO",
        "precio": 6960
    },
    "441106005": {
        "nombre": "SOMBREROS VERANO",
        "precio": 6240
    },
    "441106006": {
        "nombre": "GORRA CHE",
        "precio": 1890
    },
    "441106007": {
        "nombre": "GORRA POLS",
        "precio": 2280
    },
    "441106008": {
        "nombre": "GORRA CAZADOR SECADO RAPIDO",
        "precio": 23800
    },
    "445545000": {
        "nombre": "CUENTA GANADO",
        "precio": 3360
    },
    "445545001": {
        "nombre": "CUENTA GANADO PREMIUM 3",
        "precio": 8500
    },
    "445545002": {
        "nombre": "CUENTA GANADO",
        "precio": 5720
    },
    "441122001": {
        "nombre": "GORRA CAP DE LINO",
        "precio": 27600
    },
    "443106000": {
        "nombre": "GUANTE SIMPLE ADULTO",
        "precio": 8500
    },
    "441122002": {
        "nombre": "GORRA INGLESA DE LINO",
        "precio": 25600
    },
    "441122003": {
        "nombre": "GORRA INGLESA BOTON",
        "precio": 25600
    },
    "441126000": {
        "nombre": "INGLESA DE RAFIA",
        "precio": 15300
    },
    "441141004": {
        "nombre": "PASAMONTAÑA DE POLAR",
        "precio": 4320
    },
    "441141005": {
        "nombre": "GUANTE POLAR",
        "precio": 1590
    },
    "441141006": {
        "nombre": "GORRO ROCKY POLAR ADENTRO",
        "precio": 11500
    },
    "441160002": {
        "nombre": "GORRO CANELONES",
        "precio": 8100
    },
    "441173000": {
        "nombre": "GORRA BLINDERS",
        "precio": 7440
    },
    "445122000": {
        "nombre": "MANTA GRANDE CABALLO",
        "precio": 6360
    },
<<<<<<< HEAD
=======
    "411540006": {
        "nombre": "SWEATER SANDALO",
        "precio": 94000
    },
    "411540007": {
        "nombre": "SWEATER ROBLE",
        "precio": 87000
    },
    "241160000": {
        "nombre": "BOINA VASCA  LANA",
        "precio": 650
    },
    "241173002": {
        "nombre": "GORRA DE CAMPO",
        "precio": 19500
    },
    "241212127": {
        "nombre": "SOMBRERO AUSTRALIANO FIELTRO",
        "precio": 900
    },
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "242163000": {
        "nombre": "PASAPANUELOS METAL",
        "precio": 265
    },
    "242163001": {
        "nombre": "PASAPAÑUELO DE METAL",
        "precio": 350
    },
    "244222106": {
        "nombre": "FAJA VILLAVERDE C/GUARDA",
        "precio": 400
    },
<<<<<<< HEAD
=======
    "241101003": {
        "nombre": "GORRA CAZADORA GABARDINA",
        "precio": 12500
    },
    "241101004": {
        "nombre": "SOMBRERO AUSTRALIANO ADULTO",
        "precio": 18000
    },
    "241127000": {
        "nombre": "GORRA INGLESA FIELTRO",
        "precio": 850
    },
    "241461122": {
        "nombre": "BOINA VASCA TEJIDA ALG. PLATO 30",
        "precio": 690
    },
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "242545001": {
        "nombre": "PASAPAÑUELO DE ALPAHACA",
        "precio": 3120
    },
    "244122000": {
        "nombre": "FAJA 6 CM ARGENTINA",
        "precio": 2520
    },
    "244122001": {
        "nombre": "FAJA 9 CM ARGENTINA",
        "precio": 3240
    },
    "244122002": {
        "nombre": "FAJA 6 CM GUARDA COMBINADA 1",
        "precio": 300
    },
    "244122004": {
        "nombre": "FAJA 12 CM",
        "precio": 950
    },
    "244122005": {
        "nombre": "FAJA LISA 4",
        "precio": 480
    },
    "244122006": {
        "nombre": "FAJA LISA 6",
        "precio": 850
    },
    "244122007": {
        "nombre": "FAJA LISA 9",
        "precio": 950
    },
    "244122008": {
        "nombre": "FAJA LISA 12",
        "precio": 950
    },
    "241101003": {
        "nombre": "GORRA CAZADORA GABARDINA",
        "precio": 12500
    },
    "441143000": {
        "nombre": "GORRA INGLESA LISA AJUSTABLE",
        "precio": 19700
    },
    "441143001": {
        "nombre": "GORRA INGLESA MATELLASEADA ESCOCESA",
        "precio": 3240
    },
    "441143002": {
        "nombre": "GORRA CHARLES",
        "precio": 20000
    },
    "241101004": {
        "nombre": "SOMBRERO AUSTRALIANO ADULTO",
        "precio": 18000
    },
    "241160000": {
        "nombre": "BOINA VASCA  LANA",
        "precio": 650
    },
    "241173002": {
        "nombre": "GORRA DE CAMPO",
        "precio": 19500
    },
    "241212127": {
        "nombre": "SOMBRERO AUSTRALIANO FIELTRO",
        "precio": 900
    },
    "241127000": {
        "nombre": "GORRA INGLESA FIELTRO",
        "precio": 850
    },
    "241461122": {
        "nombre": "BOINA VASCA TEJIDA ALG. PLATO 30",
        "precio": 690
    },
    "213821106": {
        "nombre": "RUANA IRUYA",
        "precio": 900
    },
    "411122231": {
        "nombre": "SWEATER MORRIS ESCOTE V",
        "precio": 63500
    },
<<<<<<< HEAD
    "341106000": {
        "nombre": "GORRA TRABAJO CAMPO",
        "precio": 12000
    },
    "411106107": {
        "nombre": "SWEATER MARIO",
        "precio": 34800
=======
    "411122213": {
        "nombre": "CARDIGAN CEDRO",
        "precio": 89990
    },
    "411122214": {
        "nombre": "SWEATER PINO",
        "precio": 67000
    },
    "411122215": {
        "nombre": "SWEATER CAOBA",
        "precio": 52500
    },
    "411122238": {
        "nombre": "POLO FRESNO",
        "precio": 67500
    },
    "411122240": {
        "nombre": "CHALECO LENGA",
        "precio": 57000
    },
    "411122241": {
        "nombre": "CAMPERA BOREAL",
        "precio": 87000
    },
    "411122186": {
        "nombre": "SWEATER LOS CHORRILLOS",
        "precio": 56400
    },
    "411122160": {
        "nombre": "SWEATER MORRIS",
        "precio": 63500
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "411122203": {
        "nombre": "CARDIGAN BERNAL",
        "precio": 73700
    },
    "411122204": {
        "nombre": "CAMPERA SAN JUSTO",
        "precio": 95000
    },
    "411122205": {
        "nombre": "SWEATER CASEROS",
        "precio": 68700
    },
    "411122181": {
        "nombre": "SWEATER MEDRANO",
        "precio": 28800
    },
    "411122182": {
        "nombre": "SWEATER JOAQUIN",
        "precio": 28800
    },
    "411122183": {
        "nombre": "SWEATER JOSE RAYAS",
        "precio": 28800
    },
    "341106000": {
        "nombre": "GORRA TRABAJO CAMPO",
        "precio": 12000
    },
<<<<<<< HEAD
    "411122213": {
        "nombre": "CARDIGAN CEDRO",
        "precio": 89990
    },
    "411122214": {
        "nombre": "SWEATER PINO",
        "precio": 67000
    },
    "411122215": {
        "nombre": "SWEATER CAOBA",
        "precio": 52500
=======
    "341141003": {
        "nombre": "GORRO POLAR",
        "precio": 3840
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "411106107": {
        "nombre": "SWEATER MARIO",
        "precio": 34800
    },
<<<<<<< HEAD
    "411122238": {
        "nombre": "POLO FRESNO",
        "precio": 67500
=======
    "U41106006": {
        "nombre": "PILUSO PLEGABLE",
        "precio": 33500
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "U41106007": {
        "nombre": "GORRA CUBRE NUCA",
        "precio": 33500
    },
    "941122005": {
        "nombre": "AUSTRALIANO INFANTIL",
        "precio": 15000
    },
<<<<<<< HEAD
    "641122005": {
        "nombre": "BOINA ALGODÓN POMPÓN 30CM",
        "precio": 53000
    },
    "U06173135": {
        "nombre": "BORLA PEQUEÑA",
        "precio": 3270
    },
    "U06173136": {
        "nombre": "BORLA MEDIANA",
        "precio": 7190
    },
    "U06173137": {
        "nombre": "BORLA GRANDE",
        "precio": 5110
    },
    "U06173138": {
        "nombre": "BORLA GRANDE NAVIDAD",
        "precio": 5110
=======
    "842106020": {
        "nombre": "PAÑUELO LUNARES",
        "precio": 23000
    },
    "842106021": {
        "nombre": "PAÑUELO FLOR DE LIS",
        "precio": 23000
    },
    "U42106002": {
        "nombre": "PAÑUELO LISO",
        "precio": 23000
    },
    "U41122004": {
        "nombre": "SOMBRERO AUSTRALIANO CON CORDÓN REGULABLE",
        "precio": 23000
    },
    "411122250": {
        "nombre": "CARDIGAN ANTONIO",
        "precio": 77500
    },
    "411122251": {
        "nombre": "SWEATER PATRICIO",
        "precio": 76500
    },
    "411122252": {
        "nombre": "MEDIO CIERRE ALEJO",
        "precio": 79500
    },
    "441106011": {
        "nombre": "BOINA | RAFIA",
        "precio": 19500
    },
    "441543000": {
        "nombre": "GORRA INGLESA | LINO",
        "precio": 29000
    },
    "842122002": {
        "nombre": "PAÑUELO PATAGONIA SALVAJE",
        "precio": 25000
    },
    "811122311": {
        "nombre": "MUSCULOSA IGNACIA",
        "precio": 73000
    },
    "811122313": {
        "nombre": "SWAETER ANA",
        "precio": 71000
    },
    "U41106005": {
        "nombre": "PILUSO AVENTURA",
        "precio": 25000
    },
    "842135004": {
        "nombre": "PASHMINA A CUADROS",
        "precio": 30500
    },
    "845122006": {
        "nombre": "BOLSA DE LIENZO ESTAMPADA",
        "precio": 13500
    },
    "943135000": {
        "nombre": "GUANTE TEJIDO INFANTIL",
        "precio": 6500
    },
    "U42106001": {
        "nombre": "CUELLO MICROPOLAR DEPORTIVO",
        "precio": 13500
    },
    "U43135001": {
        "nombre": "GUANTE TEJIDO",
        "precio": 7500
    },
    "911122310": {
        "nombre": "SWEATER AMATISTA",
        "precio": 45000
    },
    "U41106001": {
        "nombre": "PILUSO CROCHET",
        "precio": 28500
    },
    "U41106002": {
        "nombre": "SOMBRERO CAZADOR TAPANUCA",
        "precio": 29000
    },
    "U41135003": {
        "nombre": "GORRO CORDILLERA",
        "precio": 10000
    },
    "U41135004": {
        "nombre": "GORRO GLACIAR",
        "precio": 10500
    },
    "U41135002": {
        "nombre": "GORRO CALAFATE",
        "precio": 9600
    },
    "U41135005": {
        "nombre": "GORRO LENGA",
        "precio": 11500
    },
    "U41122001": {
        "nombre": "GORRA PAMPERO GABARDINA",
        "precio": 30000
    },
    "U41122002": {
        "nombre": "GORRA PAMPERO EFECTO LAVADO",
        "precio": 30000
    },
    "U41171000": {
        "nombre": "SOMBRERO COWBOY",
        "precio": 5990
    },
    "U41171001": {
        "nombre": "SOMBRERO CEFERINO",
        "precio": 20700
    },
    "811122328": {
        "nombre": "CAPA TRIGAL",
        "precio": 79000
    },
    "811122329": {
        "nombre": "SWEATER FELIPA",
        "precio": 80500
    },
    "811122330": {
        "nombre": "REMERA FELIPA",
        "precio": 75500
    },
    "244122009": {
        "nombre": "FAJA GUARDA PAMPA REVERSIBLE 9 CM ADULTO",
        "precio": 59500
    },
    "244122010": {
        "nombre": "FAJA DOBLE GUARDA REVERSIBLE 9 CM ADULTO",
        "precio": 59500
    },
    "U41171003": {
        "nombre": "SOMBRERO FRANCISCO",
        "precio": 20700
    },
    "U42173000": {
        "nombre": "BUFANDA GUARDA",
        "precio": 5810
    },
    "244122011": {
        "nombre": "FAJA GUARDA INCAICA REVERSIBLE 9 CM ADULTO",
        "precio": 59500
    },
    "241533000": {
        "nombre": "BOINA VASCA JASPEADA FORRADA 30 CM",
        "precio": 32500
    },
    "241533001": {
        "nombre": "BOINA VASCA JASPEADA FORRADA 32 CM",
        "precio": 37500
    },
    "244122012": {
        "nombre": "FAJA GUARDA TRINADA REVERSIBLE 9 CM ADULTO",
        "precio": 62000
    },
    "241533002": {
        "nombre": "BOINA VASCA JASPEADA FORRADA 35 CM",
        "precio": 43000
    },
    "242122012": {
        "nombre": "BUFANDA GUARDA PAMPA CON FLECOS PASADOS",
        "precio": 48500
    },
    "242122014": {
        "nombre": "BUFANDA RAYADA, MOTEADA HORIZONTAL (FOTO1)",
        "precio": 44500
    },
    "242122015": {
        "nombre": "BUFANDA RAYAS FINAS VERTICALES (FOTO 2)",
        "precio": 2090
    },
    "242122016": {
        "nombre": "BUFANDA RAYAS OBLICUAS (FOTO3)",
        "precio": 2090
    },
    "242122018": {
        "nombre": "BUFANDA JACQUARD REVERSIBLE",
        "precio": 2980
    },
    "241143000": {
        "nombre": "BOINA VASCA PAÑO 32 CM",
        "precio": 59500
    },
    "242122013": {
        "nombre": "BOINA GUARDA PAMPA/GRIEGA ALGODÓN 30 CM",
        "precio": 34500
    },
    "241143001": {
        "nombre": "BOINA VASCA PAÑO 35 CM",
        "precio": 65500
    },
    "241122005": {
        "nombre": "BOINA VASCA ALGODÓN FORRADA 30 CM",
        "precio": 29500
    },
    "241122006": {
        "nombre": "BOINA VASCA ALGODÓN FORRADA 32 CM",
        "precio": 62000
    },
    "241122007": {
        "nombre": "BOINA VASCA ALGODÓN FORRADA 35 CM",
        "precio": 39500
    },
    "241122008": {
        "nombre": "BOINA VASCA ALGODÓN 32 CM CON TAFILETE",
        "precio": 54000
    },
    "241122009": {
        "nombre": "BOINA VASCA ALGODÓN 35 CM CON TAFILETE",
        "precio": 57500
    },
    "241122010": {
        "nombre": "BOINA GUARDA PAMPA ALGODÓN 30 CM",
        "precio": 42000
    },
    "241122011": {
        "nombre": "BOINA GUARDA PAMPA ALGODÓN 32 CM",
        "precio": 38500
    },
    "241122012": {
        "nombre": "BOINA GUARDA MAPUCHE ALGODÓN 30 CM",
        "precio": 37500
    },
    "241122013": {
        "nombre": "BOINA VASCA ROMBOS TRAMADOS 32 CM",
        "precio": 36000
    },
    "245122000": {
        "nombre": "RUANA DRALLON CON ROMBOS EN EL BAJO",
        "precio": 99500
    },
    "245122002": {
        "nombre": "PONCHO PESADO PEHUENSE CON FLECOS",
        "precio": 299500
    },
    "242533000": {
        "nombre": "BUFANDA TRAMA ABORIGEN ALGODÓN JASPEADO",
        "precio": 52000
    },
    "241220006": {
        "nombre": "BOINA VASCA ALGODÓN FORRADA 32CM",
        "precio": 3390
    },
    "644122001": {
        "nombre": "CINTO TEJIDO CON BORLAS",
        "precio": 38000
    },
    "645122000": {
        "nombre": "RUANA BORDADO ARTESANAL CON FLECOS",
        "precio": 134000
    },
    "645122001": {
        "nombre": "RUANA FLOR DE LIS CON FLECOS",
        "precio": 89500
    },
    "645122002": {
        "nombre": "PASHMINA CON GUARDAS REVERSIBLE",
        "precio": 79500
    },
    "245122001": {
        "nombre": "RUANA PESADA CON GUARDA ALGODÓN JASPEADO",
        "precio": 126500
    },
    "645122005": {
        "nombre": "PASHMINA CON ROMBOS VERTICALES",
        "precio": 79500
    },
    "645504000": {
        "nombre": "RUANA CON ROMBOS REVERSIBLE",
        "precio": 127500
    },
    "641122000": {
        "nombre": "BOINA VASCA ALGODÓN LINEA MUJER 30 CM",
        "precio": 33000
    },
    "641122001": {
        "nombre": "BOINA VASCA ALGODÓN BORDADA A MANO 30cm",
        "precio": 79000
    },
    "641122002": {
        "nombre": "BOINA VASCA ALGODÓN BORDADA A MANO",
        "precio": 81500
    },
    "641122003": {
        "nombre": "BOINA VASCA PAÑO BORDADA",
        "precio": 115000
    },
    "641122004": {
        "nombre": "BOINA VASCA TRAMA CROCHET MUJER",
        "precio": 39000
    },
    "941122003": {
        "nombre": "BOINA VASCA ALGODÓN FORRADA NIÑO",
        "precio": 27500
    },
    "941122004": {
        "nombre": "BOINA GUARDA PAMPA ALGODÓN NIÑO",
        "precio": 33000
    },
    "941160003": {
        "nombre": "BOINA DE NIÑO BORDADA A MANO",
        "precio": 68000
    },
    "944122002": {
        "nombre": "FAJA GUARDA PAMPA/GRIEGA NIÑO",
        "precio": 36000
    },
    "941106005": {
        "nombre": "BOINA DE NIÑO CON POMPON",
        "precio": 42500
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "U06122000": {
        "nombre": "CAMINO DE MESA 1.80CM",
        "precio": 18750
    },
    "U06122001": {
        "nombre": "CAMINO DE MES 2.40CM",
        "precio": 24960
    },
    "U06122002": {
        "nombre": "ALFOMBRA PIE DIAGONALES",
        "precio": 11020
    },
    "U06122003": {
        "nombre": "ALFOMBRA PIE RECTANGULO Y RAYAS LATERALES",
        "precio": 10260
    },
    "U06122004": {
        "nombre": "ALFOMBRA PIE ARABESCOS LATERALES",
        "precio": 11070
    },
    "U06122005": {
        "nombre": "CAMINO PASILLO DIAGONALES",
        "precio": 24820
    },
    "U06122006": {
        "nombre": "PIE DE CAMA CUADROS ENCONTRADOS 1.80",
        "precio": 26270
    },
    "U06122007": {
        "nombre": "PIE DE CAMA CUADROS ENCONTRADOS 2.4M",
        "precio": 35170
    },
    "U06122008": {
        "nombre": "PIE DE CAMA DIAGONALES 1.8M",
        "precio": 27280
    },
    "U06122009": {
        "nombre": "PIE DE CAMA DIAGONALES 2.4M",
        "precio": 39980
    },
    "U06122010": {
        "nombre": "PIE DE CAMA TRES RAYAS 1.80M",
        "precio": 25720
    },
    "U06122011": {
        "nombre": "PIE DE CAMA TRES RAYAS 2.40M",
        "precio": 34140
    },
    "U06122012": {
        "nombre": "PUNDA DE ALMOHADON RAYADA 40CM",
        "precio": 6610
    },
    "U06122013": {
        "nombre": "FUNDA DE ALMOHADON RAYADO 60CM",
        "precio": 9730
    },
    "U06122014": {
        "nombre": "CAMINO PASILLO RECTANGULO Y RAYAS",
        "precio": 21280
    },
    "U06122015": {
        "nombre": "CAMINO PASILLO ARABESCOS Y LATERALES",
        "precio": 20570
    },
<<<<<<< HEAD
    "645504001": {
        "nombre": "RUANA LISA CON FLECOS",
        "precio": 89500
    },
    "U44122003": {
        "nombre": "BOINA VASCA ALGODON BORDADA A MANO",
        "precio": 83000
    },
    "U44122000": {
        "nombre": "FAJA GUARDA MAPUCHE REVERSIBLE 12 CM",
        "precio": 66500
    },
    "U44122001": {
        "nombre": "FAJA LOBOS LISA",
        "precio": 59500
    },
    "U44122005": {
        "nombre": "BOINA VASCA ALGODÓN BORDADO INDUSTRIAL",
        "precio": 58000
    },
    "944122003": {
        "nombre": "FAJA ARGENTINA NIÑO",
        "precio": 32000
    },
    "U44122004": {
        "nombre": "BOINA VASCA GAJOS",
        "precio": 36000
    },
    "411122017": {
        "nombre": "CAMISA SOLER BAMBULA CUADROS M/C C/BOLS",
        "precio": 2280
    },
    "411122018": {
        "nombre": "CAMISA SOLER BAMBULA RAYAS M/C C/BOLS",
        "precio": 3990
    },
    "411122019": {
        "nombre": "CAMISA CEFERINO CUELLO ITALIANO FANTASIA M/L S/BOLS",
        "precio": 80500
    },
    "411122007": {
        "nombre": "CAMISA SOLER VIYELA M/L C/BOLS",
        "precio": 76000
    },
    "411122025": {
        "nombre": "CAMISA CUELLO ITALIANO CORTE NORMAL",
        "precio": 2090
    },
    "411122020": {
        "nombre": "CAMISA SOLER CUELLO ITALIANO LISA M/L S/BOLS",
        "precio": 80500
    },
    "411122021": {
        "nombre": "CAMISA SOLER LINO LISA M/L C/BOLS",
        "precio": 15300
    },
    "411122022": {
        "nombre": "CAMISA SOLER LINO RAYAS M/L C/BOLS",
        "precio": 3490
    },
    "411122023": {
        "nombre": "CAMISA SOLER LINO CUADROS M/L C/BOLS",
        "precio": 22900
    },
    "411122206": {
        "nombre": "CAMISA SOLER CUELLO MAO",
        "precio": 82000
    },
    "411122207": {
        "nombre": "CAMISA MONTURA",
        "precio": 82000
    },
    "411122208": {
        "nombre": "CAMISA SOLER CUELLO INGLES M/C FANTASIA",
        "precio": 42000
    },
    "411122227": {
        "nombre": "CAMISA SOLER CUELLO ITALIANO COMBINADA",
        "precio": 72500
    },
    "411122228": {
        "nombre": "CAMISA SOLER CUELLO ITALIANO SIN BOTON M/L",
        "precio": 80500
    },
    "411122229": {
        "nombre": "CAMISA SOLER CUELLO ITALIANO SIN BOTON M/L",
        "precio": 80500
    },
    "411122230": {
        "nombre": "CAMISACO LEÑADOR",
        "precio": 86500
    },
    "411122104": {
        "nombre": "CAMISA CEFERINO CUELLO ITALIANO SIN BOTON M|L SIN BOLSILLO - FIBRANA",
        "precio": 17900
    },
    "411122105": {
        "nombre": "CAMISA CEFERINO CUELLO ITALIANO SIN BOTON M|L SIN BOLSILLO POPLIN LISA",
        "precio": 17900
    },
    "411122057": {
        "nombre": "CAMISA SOLER ÍNDIGO M/C C/BOLS",
        "precio": 2280
    },
    "411122082": {
        "nombre": "CAMISA SALAS C/CINTA",
        "precio": 4620
    },
    "411122143": {
        "nombre": "CAMISA SOLER CUELLO ITALIANO S/B LINO",
        "precio": 88500
    },
    "411122144": {
        "nombre": "CAMISA RODEO",
        "precio": 21600
    },
    "411124000": {
        "nombre": "CAMISA SOLER M/L H. GAB.",
        "precio": 11020
    },
    "411124001": {
        "nombre": "CAMISA SOLER CUELLO INGLES BOTON ML C/B POPLIN CUADROS",
        "precio": 69000
    },
    "241122014": {
        "nombre": "BOINA LISA LIVIANA 32CM",
        "precio": 33000
    },
    "244122013": {
        "nombre": "FAJA ARGENTINA",
        "precio": 48000
    },
    "241533000": {
        "nombre": "BOINA VASCA JASPEADA FORRADA 30 CM",
        "precio": 32500
    },
    "241533001": {
        "nombre": "BOINA VASCA JASPEADA FORRADA 32 CM",
        "precio": 37500
    },
    "241533002": {
        "nombre": "BOINA VASCA JASPEADA FORRADA 35 CM",
        "precio": 43000
    },
    "242122012": {
        "nombre": "BUFANDA GUARDA PAMPA CON FLECOS PASADOS",
        "precio": 48500
    },
    "242122014": {
        "nombre": "BUFANDA RAYADA, MOTEADA HORIZONTAL (FOTO1)",
        "precio": 44500
    },
    "242122015": {
        "nombre": "BUFANDA RAYAS FINAS VERTICALES (FOTO 2)",
        "precio": 2090
    },
    "242122016": {
        "nombre": "BUFANDA RAYAS OBLICUAS (FOTO3)",
        "precio": 2090
    },
    "242122018": {
        "nombre": "BUFANDA JACQUARD REVERSIBLE",
        "precio": 2980
    },
    "241143000": {
        "nombre": "BOINA VASCA PAÑO 32 CM",
        "precio": 59500
    },
    "242122013": {
        "nombre": "BOINA GUARDA PAMPA/GRIEGA ALGODÓN 30 CM",
        "precio": 34500
    },
    "241143001": {
        "nombre": "BOINA VASCA PAÑO 35 CM",
        "precio": 65500
    },
    "241220006": {
        "nombre": "BOINA VASCA ALGODÓN FORRADA 32CM",
        "precio": 3390
    },
    "241122005": {
        "nombre": "BOINA VASCA ALGODÓN FORRADA 30 CM",
        "precio": 29500
    },
    "241122006": {
        "nombre": "BOINA VASCA ALGODÓN FORRADA 32 CM",
        "precio": 62000
    },
    "241122007": {
        "nombre": "BOINA VASCA ALGODÓN FORRADA 35 CM",
        "precio": 39500
    },
    "241122008": {
        "nombre": "BOINA VASCA ALGODÓN 32 CM CON TAFILETE",
        "precio": 54000
    },
    "241122009": {
        "nombre": "BOINA VASCA ALGODÓN 35 CM CON TAFILETE",
        "precio": 57500
    },
    "241122010": {
        "nombre": "BOINA GUARDA PAMPA ALGODÓN 30 CM",
        "precio": 42000
    },
    "241122011": {
        "nombre": "BOINA GUARDA PAMPA ALGODÓN 32 CM",
        "precio": 38500
    },
    "241122012": {
        "nombre": "BOINA GUARDA MAPUCHE ALGODÓN 30 CM",
        "precio": 37500
    },
    "241122013": {
        "nombre": "BOINA VASCA ROMBOS TRAMADOS 32 CM",
        "precio": 36000
    },
    "244122009": {
        "nombre": "FAJA GUARDA PAMPA REVERSIBLE 9 CM ADULTO",
        "precio": 59500
    },
    "244122010": {
        "nombre": "FAJA DOBLE GUARDA REVERSIBLE 9 CM ADULTO",
        "precio": 59500
    },
    "244122011": {
        "nombre": "FAJA GUARDA INCAICA REVERSIBLE 9 CM ADULTO",
        "precio": 59500
    },
    "244122012": {
        "nombre": "FAJA GUARDA TRINADA REVERSIBLE 9 CM ADULTO",
        "precio": 62000
    },
    "245122000": {
        "nombre": "RUANA DRALLON CON ROMBOS EN EL BAJO",
        "precio": 99500
    },
    "245122001": {
        "nombre": "RUANA PESADA CON GUARDA ALGODÓN JASPEADO",
        "precio": 126500
    },
    "644122001": {
        "nombre": "CINTO TEJIDO CON BORLAS",
        "precio": 38000
    },
    "645122000": {
        "nombre": "RUANA BORDADO ARTESANAL CON FLECOS",
        "precio": 134000
    },
    "645122001": {
        "nombre": "RUANA FLOR DE LIS CON FLECOS",
        "precio": 89500
    },
    "645122002": {
        "nombre": "PASHMINA CON GUARDAS REVERSIBLE",
        "precio": 79500
    },
    "245122002": {
        "nombre": "PONCHO PESADO PEHUENSE CON FLECOS",
        "precio": 299500
    },
    "242533000": {
        "nombre": "BUFANDA TRAMA ABORIGEN ALGODÓN JASPEADO",
        "precio": 52000
    },
    "645122005": {
        "nombre": "PASHMINA CON ROMBOS VERTICALES",
        "precio": 79500
    },
    "645504000": {
        "nombre": "RUANA CON ROMBOS REVERSIBLE",
        "precio": 127500
    },
    "641122000": {
        "nombre": "BOINA VASCA ALGODÓN LINEA MUJER 30 CM",
        "precio": 33000
    },
    "641122001": {
        "nombre": "BOINA VASCA ALGODÓN BORDADA A MANO 30cm",
        "precio": 79000
    },
    "641122002": {
        "nombre": "BOINA VASCA ALGODÓN BORDADA A MANO",
        "precio": 81500
    },
    "641122003": {
        "nombre": "BOINA VASCA PAÑO BORDADA",
        "precio": 115000
    },
    "641122004": {
        "nombre": "BOINA VASCA TRAMA CROCHET MUJER",
        "precio": 39000
    },
    "941122003": {
        "nombre": "BOINA VASCA ALGODÓN FORRADA NIÑO",
        "precio": 27500
    },
    "941122004": {
        "nombre": "BOINA GUARDA PAMPA ALGODÓN NIÑO",
        "precio": 33000
    },
    "941160003": {
        "nombre": "BOINA DE NIÑO BORDADA A MANO",
        "precio": 68000
    },
    "944122002": {
        "nombre": "FAJA GUARDA PAMPA/GRIEGA NIÑO",
        "precio": 36000
    },
    "U11106000": {
        "nombre": "REMERA PRIMERA PIEL",
        "precio": 33500
    },
    "U11106002": {
        "nombre": "REMERA PRIMERA PIEL BASICA",
        "precio": 23500
    },
    "U11106003": {
        "nombre": "MICROPOLAR OTTO W",
        "precio": 83000
    },
    "941106005": {
        "nombre": "BOINA DE NIÑO CON POMPON",
        "precio": 42500
    },
=======
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "844122000": {
        "nombre": "CINTO TEJIDO 4 CM",
        "precio": 34500
    },
    "U44122003": {
        "nombre": "BOINA VASCA ALGODON BORDADA A MANO",
        "precio": 83000
    },
    "U44122000": {
        "nombre": "FAJA GUARDA MAPUCHE REVERSIBLE 12 CM",
        "precio": 66500
    },
    "U44122001": {
        "nombre": "FAJA LOBOS LISA",
        "precio": 59500
    },
    "U06173135": {
        "nombre": "BORLA PEQUEÑA",
        "precio": 3270
    },
<<<<<<< HEAD
    "812106296": {
        "nombre": "PANTALÓN LIBERTAD 2",
        "precio": 94500
    },
    "U12106000": {
        "nombre": "PRIMERA PIEL PANTALÓN UNISEX",
        "precio": 26400
=======
    "U06173136": {
        "nombre": "BORLA MEDIANA",
        "precio": 7190
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "U06173137": {
        "nombre": "BORLA GRANDE",
        "precio": 5110
    },
    "U06173138": {
        "nombre": "BORLA GRANDE NAVIDAD",
        "precio": 5110
    },
<<<<<<< HEAD
    "411106117": {
        "nombre": "CAMISA TRABAJO SUPLEX MANGA CORTA",
        "precio": 73500
=======
    "241122014": {
        "nombre": "BOINA LISA LIVIANA 32CM",
        "precio": 33000
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "244122013": {
        "nombre": "FAJA ARGENTINA",
        "precio": 48000
    },
<<<<<<< HEAD
    "911106031": {
        "nombre": "REMERA PRIMERA PIEL",
        "precio": 30000
    },
    "812106056": {
        "nombre": "PANTALÓN COSTA",
        "precio": 13900
    },
    "811140039": {
        "nombre": "REMERA M/C MUJER ESTAMPA NATIVA",
        "precio": 3990
    },
    "811140040": {
        "nombre": "REMERA M/C MUJER ESTAMPA LOGO CARDENAL",
        "precio": 3990
    },
    "811140041": {
        "nombre": "REMERA M/C MUJER SIMPLEZA BORDADO",
        "precio": 4990
    },
    "811140042": {
        "nombre": "REMERA M/C MUJER FLOR BORDADO",
        "precio": 3990
    },
    "811140043": {
        "nombre": "REMERA M/L RUMBOS",
        "precio": 4990
    },
    "811147019": {
        "nombre": "MUSCULOSA ABRIL",
        "precio": 14000
    },
    "811140050": {
        "nombre": "REMERA RAMO",
        "precio": 28500
    },
    "811140051": {
        "nombre": "REMERA ANIMAL PRINT",
        "precio": 25300
    },
    "811140052": {
        "nombre": "REMERA RELIEVE",
        "precio": 28900
    },
    "811168010": {
        "nombre": "VESTIDO PAULA ESCOT. REDONDO",
        "precio": 9840
=======
    "944122003": {
        "nombre": "FAJA ARGENTINA NIÑO",
        "precio": 32000
    },
    "U44122004": {
        "nombre": "BOINA VASCA GAJOS",
        "precio": 36000
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "811140051": {
        "nombre": "REMERA ANIMAL PRINT",
        "precio": 25300
    },
    "811140052": {
        "nombre": "REMERA RELIEVE",
        "precio": 28900
    },
    "812106080": {
        "nombre": "PANTALÓN LIBERTAD",
        "precio": 108000
    },
    "812106044": {
        "nombre": "PANTALÓN RAYADO S",
        "precio": 6190
    },
    "812106045": {
        "nombre": "PANTALÓN MANCHAS S",
        "precio": 6190
    },
<<<<<<< HEAD
    "812106080": {
        "nombre": "PANTALÓN LIBERTAD",
        "precio": 108000
    },
=======
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "812122019": {
        "nombre": "SHORT QUINTA",
        "precio": 10700
    },
    "812106093": {
        "nombre": "PANTALÓN MIRADOR",
        "precio": 71500
    },
<<<<<<< HEAD
=======
    "812106056": {
        "nombre": "PANTALÓN COSTA",
        "precio": 13900
    },
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "713106202": {
        "nombre": "ROMPEVIENTO MAYA AVE",
        "precio": 85500
    },
    "811106263": {
        "nombre": "CAMPERA CARMEN",
        "precio": 56200
    },
    "811106265": {
        "nombre": "ROMPEVIENTO MAYA",
        "precio": 76000
    },
    "811108002": {
        "nombre": "CHALECO ARCE",
        "precio": 51600
    },
    "811108003": {
        "nombre": "CAMPERA ARCE POLAR",
        "precio": 61200
    },
    "811106124": {
        "nombre": "REMERA M/L RAYADA S",
        "precio": 8520
    },
    "811106125": {
        "nombre": "REMERA M/L MANCHAS S",
        "precio": 5520
    },
    "811106126": {
        "nombre": "REMERA M/L ANIMAL S",
        "precio": 5520
    },
    "811122126": {
        "nombre": "REMERA FLORES",
        "precio": 9900
    },
    "811122127": {
        "nombre": "REMERA FRASE",
        "precio": 9900
    },
    "811122128": {
        "nombre": "VESTIDO MANANTIALES ESC. EN V",
        "precio": 10320
    },
    "811122129": {
        "nombre": "VESTIDO VERANIEGO LARGO",
        "precio": 12240
    },
    "811122131": {
        "nombre": "REMERA ESTAMPADA CAMIONETA",
        "precio": 10320
    },
    "811122133": {
        "nombre": "REMERA CALMA",
        "precio": 22900
    },
<<<<<<< HEAD
    "811106269": {
        "nombre": "CAMISA MONTAÑA",
        "precio": 73500
=======
    "811108002": {
        "nombre": "CHALECO ARCE",
        "precio": 51600
    },
    "811108003": {
        "nombre": "CAMPERA ARCE POLAR",
        "precio": 61200
    },
    "811122230": {
        "nombre": "REMERA LASER",
        "precio": 15300
    },
    "811140039": {
        "nombre": "REMERA M/C MUJER ESTAMPA NATIVA",
        "precio": 3990
    },
    "811140040": {
        "nombre": "REMERA M/C MUJER ESTAMPA LOGO CARDENAL",
        "precio": 3990
    },
    "811140041": {
        "nombre": "REMERA M/C MUJER SIMPLEZA BORDADO",
        "precio": 4990
    },
    "811140042": {
        "nombre": "REMERA M/C MUJER FLOR BORDADO",
        "precio": 3990
    },
    "811140043": {
        "nombre": "REMERA M/L RUMBOS",
        "precio": 4990
    },
    "811122293": {
        "nombre": "CHOMBA ANTONIA",
        "precio": 57500
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "811122084": {
        "nombre": "REMERA MUJER ESTAMPA AGUILA",
        "precio": 2380
    },
    "811122085": {
        "nombre": "REMERA MUJER ESTAMPA OLIVAS",
        "precio": 4990
    },
    "811122087": {
        "nombre": "REMERA M/L MUJER ESTAMPA CEIBO",
        "precio": 7900
    },
    "811122088": {
        "nombre": "REMERA M/L MUJER ESTAMPA LOGO CARDENAL",
        "precio": 7900
    },
    "811122089": {
        "nombre": "REMERA M/L MUJER  LOGO FLOR",
        "precio": 9900
    },
<<<<<<< HEAD
    "811122230": {
        "nombre": "REMERA LASER",
        "precio": 15300
    },
    "811122293": {
        "nombre": "CHOMBA ANTONIA",
        "precio": 57500
    },
=======
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "811122294": {
        "nombre": "REMERA BEATRIZ",
        "precio": 37000
    },
    "811122295": {
        "nombre": "REMERA INDIANA",
        "precio": 37000
    },
    "811122296": {
        "nombre": "REMERA LUNA",
        "precio": 38500
    },
    "811122297": {
        "nombre": "REMERA MARGARITA",
        "precio": 41000
    },
    "412122150": {
        "nombre": "REMERA SELLO",
        "precio": 10900
    },
    "412506010": {
        "nombre": "BERMUDA VIAJERO",
        "precio": 94300
    },
    "412506011": {
        "nombre": "PANTALÓN VIAJERO",
        "precio": 37500
    },
    "413106042": {
        "nombre": "CAMPERA CABILDO",
        "precio": 98400
    },
    "413106043": {
        "nombre": "CAMPERA VENTISQUERA",
        "precio": 133500
    },
<<<<<<< HEAD
    "412139006": {
        "nombre": "BERMUDA DESCANSO",
        "precio": 45200
    },
    "411122188": {
        "nombre": "REMERA CHAPA",
        "precio": 32300
    },
    "411122189": {
        "nombre": "REMERA GUITARRA",
        "precio": 23300
    },
    "411122190": {
        "nombre": "REMERA SENTIDO",
        "precio": 28300
    },
=======
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "411140147": {
        "nombre": "REMERA MANGA CORTA CABALLOS",
        "precio": 8990
    },
    "412106002": {
        "nombre": "BERMUDA DESCANSO SECADO RAPIDO",
        "precio": 900
    },
<<<<<<< HEAD
    "412106005": {
        "nombre": "BERMUDA DESCANSO SECADO RAPIDO",
        "precio": 11760
    },
=======
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "412106029": {
        "nombre": "PANTALÓN VIAJERO SECADO RAPIDO",
        "precio": 115000
    },
    "412106030": {
        "nombre": "BERMUDA VIAJERO SECADO RAPIDO",
        "precio": 96500
    },
    "412106032": {
        "nombre": "PANTALÓN VIAJERO DESMONTABLE",
        "precio": 129000
    },
    "412106033": {
        "nombre": "SHORT MUNDO",
        "precio": 78000
    },
    "412106107": {
        "nombre": "PANTALÓN TRAVESIA",
        "precio": 99000
    },
<<<<<<< HEAD
    "313106201": {
        "nombre": "ROMPEVIENTO ORTIZ AVE",
        "precio": 89900
=======
    "412106005": {
        "nombre": "BERMUDA DESCANSO SECADO RAPIDO",
        "precio": 11760
    },
    "412139006": {
        "nombre": "BERMUDA DESCANSO",
        "precio": 45200
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "312152000": {
        "nombre": "BERMUDA RUTA",
        "precio": 78000
    },
<<<<<<< HEAD
    "411122232": {
        "nombre": "POLO HORIZONTE",
        "precio": 66000
    },
    "411122233": {
        "nombre": "POLO ALBA",
        "precio": 72000
    },
    "411122234": {
        "nombre": "REMERA MAREA",
        "precio": 42000
    },
    "411122235": {
        "nombre": "REMERA SERENIDAD",
        "precio": 42000
    },
    "411122236": {
        "nombre": "REMERA RINGER",
        "precio": 49500
    },
    "411122237": {
        "nombre": "POLO RAÍCES",
        "precio": 65000
    },
    "411122150": {
        "nombre": "REMERA SELLO",
        "precio": 6360
    },
    "411122151": {
        "nombre": "REMERA PROVINCIAS",
        "precio": 6360
    },
    "411122152": {
        "nombre": "REMERA PLANETA",
        "precio": 10900
    },
    "411122153": {
        "nombre": "REMERA PLAYA",
        "precio": 10900
    },
    "411122154": {
        "nombre": "REMERA BICI",
        "precio": 6360
    },
    "411122156": {
        "nombre": "REMERA ESTAMPA REFUGIO",
        "precio": 11900
    },
    "411122158": {
        "nombre": "REMERA ESTAMPA TEXTURA",
        "precio": 8990
    },
    "411122159": {
        "nombre": "REMERA VENTURA CON PUÑO",
        "precio": 25700
    },
    "411122145": {
        "nombre": "REMERA BIENESTAR ALGODÓN",
        "precio": 29900
    },
    "411122076": {
        "nombre": "REMERA M/C HOMBRE ESTAMPA ANDES",
        "precio": 8990
    },
    "411122077": {
        "nombre": "REMERA M/C HOMBRE ESTAMPA ALTA MAR",
        "precio": 8990
    },
    "411122078": {
        "nombre": "REMERA M/C HOMBRE ESTAMPA MATE",
        "precio": 8990
    },
    "411122079": {
        "nombre": "REMERA M/C HOMBRE ESTAMPA R40",
        "precio": 8990
    },
    "411122080": {
        "nombre": "REMERA M/C HOMBRE LOGO CARDENAL",
        "precio": 8990
    },
    "411122081": {
        "nombre": "REMERA M/L HOMBRE LOGO CARDENAL COMBINADO",
        "precio": 4880
    },
    "411106108": {
        "nombre": "CAMISA ACTIVIDAD",
        "precio": 106000
    },
    "411106109": {
        "nombre": "CAMISA TRABAJO",
        "precio": 78000
    },
    "411106110": {
        "nombre": "CAMPERA PACHECO",
        "precio": 63600
    },
    "411106004": {
        "nombre": "REMERA BIENESTAR RAYADA",
        "precio": 22800
    },
    "411106005": {
        "nombre": "CHALECO CRUZ CORDERITO",
        "precio": 67200
    },
    "411106006": {
        "nombre": "CHALECO CABILDO",
        "precio": 78000
=======
    "313106201": {
        "nombre": "ROMPEVIENTO ORTIZ AVE",
        "precio": 89900
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "411140176": {
        "nombre": "REMERA BICI AVENTURA",
        "precio": 25300
    },
    "411140177": {
        "nombre": "REMERA HISTORIA",
        "precio": 28500
    },
    "411140178": {
        "nombre": "REMERA ALPARGATAS",
        "precio": 16500
    },
    "411140179": {
        "nombre": "REMERA MALTINTO",
        "precio": 29900
    },
    "411140120": {
        "nombre": "REMERA M/C HOMBRE ESTAMPA AVENTURA",
        "precio": 5280
    },
    "411140121": {
        "nombre": "REMERA M/C HOMBRE ESTAMPA FARO",
        "precio": 8990
    },
    "411140122": {
        "nombre": "REMERA M/C HOMBRE ESTAMPA FRAGATA",
        "precio": 8990
    },
    "411140123": {
        "nombre": "REMERA M/C HOMBRE ESTAMPA CIERVO",
        "precio": 7440
    },
    "411140124": {
        "nombre": "REMERA M/C HOMBRE LOGO CARDENAL",
        "precio": 6360
    },
    "411140125": {
        "nombre": "REMERA M/C PECES",
        "precio": 10900
    },
    "411140126": {
        "nombre": "REMERA M/ HOMBRE AREA",
        "precio": 10900
    },
    "411140127": {
        "nombre": "REMERA M/C HOMBRE CEDRO",
        "precio": 6360
    },
    "411140128": {
        "nombre": "REMERA M/C HOMBRE EXPEDICION",
        "precio": 3990
    },
    "411140129": {
        "nombre": "REMERA RINGER",
        "precio": 22100
    },
<<<<<<< HEAD
=======
    "411106117": {
        "nombre": "CAMISA TRABAJO SUPLEX MANGA CORTA",
        "precio": 73500
    },
    "U12106000": {
        "nombre": "PRIMERA PIEL PANTALÓN UNISEX",
        "precio": 26400
    },
    "U12106001": {
        "nombre": "PANTALÓN PRIMERA PIEL",
        "precio": 33400
    },
    "U12106002": {
        "nombre": "PANTALÓN PRIMERA PIEL BASICO",
        "precio": 23200
    },
    "U11106000": {
        "nombre": "REMERA PRIMERA PIEL",
        "precio": 33500
    },
    "U11106002": {
        "nombre": "REMERA PRIMERA PIEL BASICA",
        "precio": 23500
    },
    "U11106003": {
        "nombre": "MICROPOLAR OTTO W",
        "precio": 83000
    },
    "812106296": {
        "nombre": "PANTALÓN LIBERTAD 2",
        "precio": 94500
    },
    "U11106004": {
        "nombre": "MICROPOLAR OTTO",
        "precio": 62000
    },
    "U11106005": {
        "nombre": "CHALECO CAMPANARIO",
        "precio": 57600
    },
    "U11106006": {
        "nombre": "CAMPERA CAMPANARIO",
        "precio": 67200
    },
    "U11106007": {
        "nombre": "CAMPANARIO MEDIO CIERRE",
        "precio": 55200
    },
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "424119000": {
        "nombre": "BORCEGO NOGAL GAMUZA",
        "precio": 2085
    },
    "424119001": {
        "nombre": "BORCEGO CHALCHAL GAMUZA",
        "precio": 1976
    },
    "424171001": {
        "nombre": ",",
        "precio": 170
    },
    "824171001": {
        "nombre": "OJOTAS MUJER ESTAMPADAS",
        "precio": 170
    },
<<<<<<< HEAD
=======
    "813106024": {
        "nombre": "SACO LEALES C/ CAPUCHA PIEL (MARISA)",
        "precio": 22490
    },
    "913533000": {
        "nombre": "CHALECO ANIZ NIÑO JERSEY PIEL",
        "precio": 4790
    },
    "842173004": {
        "nombre": "PAÑUELOS 0,7 * 0,7",
        "precio": 2100
    },
    "842173006": {
        "nombre": "PAÑUELOS 0,50",
        "precio": 1220
    },
    "843122000": {
        "nombre": "PANTUFLA MUJER NEW TELA",
        "precio": 2330
    },
    "813122001": {
        "nombre": "CAMPERA BASICA LAPACHITO",
        "precio": 15500
    },
    "813122002": {
        "nombre": "PARKAA LAS PALMAS (GROO)",
        "precio": 115700
    },
    "813122003": {
        "nombre": "CAMPERA CAZADORA AZUCENA GROO",
        "precio": 15500
    },
    "813122006": {
        "nombre": "PARKA CAMELIA",
        "precio": 199000
    },
    "813122007": {
        "nombre": "CAMPERA POSADAS BULL",
        "precio": 165000
    },
    "813122010": {
        "nombre": "CHAQUETA MALENA",
        "precio": 129300
    },
    "813106082": {
        "nombre": "TRENCH ADELINA NAPALIZADO",
        "precio": 270000
    },
    "813106083": {
        "nombre": "CAMPERA BRUNA",
        "precio": 230000
    },
    "813106084": {
        "nombre": "CAMISACO UMA ESPIGA",
        "precio": 180000
    },
    "813106089": {
        "nombre": "CHAQUETA REPUBLICA",
        "precio": 141300
    },
    "812536000": {
        "nombre": "PANTALÓN BRENDA",
        "precio": 94800
    },
    "812106058": {
        "nombre": "PANTALÓN TRINIDAD FANTASIA",
        "precio": 13900
    },
    "812106059": {
        "nombre": "PANTALÓN TIRNIDAD",
        "precio": 22200
    },
    "812506033": {
        "nombre": "PANTALÓN BRENDA",
        "precio": 92900
    },
    "812506034": {
        "nombre": "PANTALÓN MARGARITA",
        "precio": 89700
    },
    "813106016": {
        "nombre": "BOMBER MUJER NYLON",
        "precio": 47840
    },
    "813106068": {
        "nombre": "CHAQUETA URSULA",
        "precio": 51060
    },
    "813106069": {
        "nombre": "PILOTIN MAR DEL PLATA",
        "precio": 79400
    },
    "813106070": {
        "nombre": "BLEAZER MAGNOLIA",
        "precio": 176500
    },
    "813106085": {
        "nombre": "CAMISACO UMA",
        "precio": 180000
    },
    "813106086": {
        "nombre": "CAMPERA MISIONES MUJER",
        "precio": 230000
    },
    "813106088": {
        "nombre": "CAMISACO ALEJANDRINA",
        "precio": 160000
    },
    "813106081": {
        "nombre": "TRENCH ADELINA GAMUZÓN",
        "precio": 270000
    },
    "813106071": {
        "nombre": "TAPADO TAINA combinado cuero",
        "precio": 225000
    },
    "813106072": {
        "nombre": "TRENCH CON LAZO SOFIA",
        "precio": 163700
    },
    "813106073": {
        "nombre": "BLAZER MIA",
        "precio": 202400
    },
    "813106074": {
        "nombre": "CAMISACO MARCELINA",
        "precio": 89990
    },
    "813106075": {
        "nombre": "CHALECO AZALEA",
        "precio": 120000
    },
    "813106076": {
        "nombre": "CHAQUETA MAGDALENA CUPRO",
        "precio": 99200
    },
    "813128004": {
        "nombre": "CAMPERA INFLABLE ALHELI MICROFIBRA",
        "precio": 7670
    },
    "813134000": {
        "nombre": "CAMPERA RAMALLO M.C.CRASH",
        "precio": 350000
    },
    "813134001": {
        "nombre": "CHAQUETA OLGA",
        "precio": 450000
    },
    "813134053": {
        "nombre": "CAMPERA RUFINO",
        "precio": 485000
    },
    "813134054": {
        "nombre": "CAMISACO LA CUMBRE",
        "precio": 370000
    },
    "813134055": {
        "nombre": "CAMPERA URSULA",
        "precio": 440000
    },
    "813142001": {
        "nombre": "BOMBER LIRIO (NYLON)",
        "precio": 2340
    },
    "813142002": {
        "nombre": "ROMPEVIENTO RESISTENCIA  (NYLON)",
        "precio": 43250
    },
    "813142004": {
        "nombre": "CAMPERA INFLABLE ALPINA NYLON",
        "precio": 30360
    },
    "813142005": {
        "nombre": "ROMPEVIENTO FLORENCIA",
        "precio": 135400
    },
    "813143000": {
        "nombre": "MONTGOMERY CON CAPUCHA PAÑO",
        "precio": 12586
    },
    "813143002": {
        "nombre": "BOMBER TAFI PAÑO",
        "precio": 10800
    },
    "813143006": {
        "nombre": "TRENCH MONTERO",
        "precio": 43080
    },
    "813143007": {
        "nombre": "TAPADO LULES",
        "precio": 40800
    },
    "813143008": {
        "nombre": "TAPADO LARGO BUENOS AIRES",
        "precio": 77280
    },
    "813143009": {
        "nombre": "7-8 CON CAPUCHA CHENOA",
        "precio": 61990
    },
    "813134002": {
        "nombre": "CAMISACO AMARANTO",
        "precio": 299500
    },
    "813134050": {
        "nombre": "CHAQUETA ROSENDA",
        "precio": 317300
    },
    "813134051": {
        "nombre": "CAMISA OLIVOS CUERO",
        "precio": 360000
    },
    "813160000": {
        "nombre": "SACO JULIA",
        "precio": 210000
    },
    "813172002": {
        "nombre": "CAMISA MONTSERRAT NAPA DE CABRA",
        "precio": 4300
    },
    "813500003": {
        "nombre": "CAMISACO SIERRA MORENA",
        "precio": 1350
    },
    "813500004": {
        "nombre": "VESTIDO DE LAS CAÑAS",
        "precio": 1300
    },
    "813506000": {
        "nombre": "CHAQUETA VILMA",
        "precio": 120600
    },
    "813506001": {
        "nombre": "CAMISACO MARGARITA",
        "precio": 89990
    },
    "813521000": {
        "nombre": "BLAZER GRECIA",
        "precio": 215500
    },
    "813533000": {
        "nombre": "MONTGOMERY CON CAPUCHA SÍMIL CORDERITO",
        "precio": 30960
    },
    "813533002": {
        "nombre": "TAPADO LULES  CORDERITO C / SOLAPA",
        "precio": 29520
    },
    "813533003": {
        "nombre": "TAPADO MONTEROS CUELLO A LA BASE ALGODÓN C/ CORDERITO",
        "precio": 11480
    },
    "813533004": {
        "nombre": "CHALECO ANIZ MUJER  JERSEY/PIEL",
        "precio": 5180
    },
    "813536000": {
        "nombre": "BLAZER CRUZADO MIA",
        "precio": 160400
    },
    "813540000": {
        "nombre": "SACO MALVA",
        "precio": 184000
    },
    "813522000": {
        "nombre": "CAMISACO MARGARITA",
        "precio": 114500
    },
    "813543000": {
        "nombre": "BLAZER MAGNOLIA",
        "precio": 227600
    },
    "813543001": {
        "nombre": "CHALECO AMORE",
        "precio": 134100
    },
    "812543001": {
        "nombre": "CAPRI ERNESTINA",
        "precio": 18360
    },
    "812543002": {
        "nombre": "FALDA AURORA",
        "precio": 13920
    },
    "812543003": {
        "nombre": "PANTALÓN LOURDES LINO",
        "precio": 53550
    },
    "812543004": {
        "nombre": "PANTALÓN OFELIA LINO",
        "precio": 22080
    },
    "812543005": {
        "nombre": "PANTALÓN OFELIA LINO RAYADO",
        "precio": 22080
    },
    "812543006": {
        "nombre": "PANTALÓN TRINIDAD",
        "precio": 22200
    },
    "812543007": {
        "nombre": "PANTALÓN ORNELLA LINO",
        "precio": 105800
    },
    "813543002": {
        "nombre": "CHALECO AZALEA LINO",
        "precio": 125800
    },
    "812543008": {
        "nombre": "PANTALÓN TERESA",
        "precio": 105600
    },
    "812543010": {
        "nombre": "CAPRI AMORE",
        "precio": 102600
    },
    "812543011": {
        "nombre": "BERMUDA COLIBRI",
        "precio": 88500
    },
    "812543013": {
        "nombre": "PANTALÓN CAMILA NATURAL VISCOSA",
        "precio": 109600
    },
    "813101002": {
        "nombre": "PARKA DEL SUR GABARDINA",
        "precio": 15900
    },
    "813101003": {
        "nombre": "CAMISACO SANTA ROSA M GABARDINA",
        "precio": 1150
    },
    "813101004": {
        "nombre": "CAMPERA ESMERALDA GABARDINA",
        "precio": 1490
    },
    "813101006": {
        "nombre": "CAMPERA DIAMANTE CLASICA",
        "precio": 1450
    },
    "813101008": {
        "nombre": "CAMPERA BÁSICA LAPACHITO (GABARDINA)",
        "precio": 6890
    },
    "813101009": {
        "nombre": "PARKA LAS PALMAS (GABARDINA)",
        "precio": 55000
    },
    "813101011": {
        "nombre": "CAMISACO SIERRA MORENA GABARDINA",
        "precio": 3160
    },
    "813101012": {
        "nombre": "CAMISA SANTA ROSA COMBINADA GABARDINA",
        "precio": 2620
    },
    "813101013": {
        "nombre": "PARKA RESISTENCIA GABARDINA",
        "precio": 115700
    },
    "813101014": {
        "nombre": "CHAQUETA CUELLO A LA BASE GAB.",
        "precio": 79990
    },
    "813101016": {
        "nombre": "CHAQUETA BÁSICA GABARDINA",
        "precio": 3110
    },
    "813101017": {
        "nombre": "PARKA DEL SUR VERANO",
        "precio": 27120
    },
    "813101018": {
        "nombre": "PARKA AMBAR",
        "precio": 28560
    },
    "813101019": {
        "nombre": "CHAQUETA URSULA",
        "precio": 56900
    },
    "813102000": {
        "nombre": "BLAZER CRUZADO MIA",
        "precio": 168600
    },
    "812543009": {
        "nombre": "PANTALÓN BRENDA LINO",
        "precio": 102300
    },
    "812543012": {
        "nombre": "SHORT MAR DE LAS PAMPAS",
        "precio": 84300
    },
    "813106028": {
        "nombre": "CARDIGAN AMARÚ TWIL SCUBA",
        "precio": 80000
    },
    "813106029": {
        "nombre": "TAPADO CUELLO SOLAPA QUILLÉN COATING SUEDE// NEW",
        "precio": 7830
    },
    "813106030": {
        "nombre": "CHAQUETA CRUZADA WAMÁN COATING SUEDE// NEW",
        "precio": 8860
    },
    "813106031": {
        "nombre": "PARKA DEL SUR COATING SUEDE// NEW",
        "precio": 45450
    },
    "813106033": {
        "nombre": "CARDIGAN AMARÚ COATING",
        "precio": 23760
    },
    "813106034": {
        "nombre": "TREN MONTERO COATING",
        "precio": 23280
    },
    "813106035": {
        "nombre": "CHAQUETA CRUZADA WAMAN COATING",
        "precio": 24650
    },
    "813106036": {
        "nombre": "PARKA DEL SUR",
        "precio": 82300
    },
    "813106037": {
        "nombre": "CHAQUETA CUELLO A LA BASE",
        "precio": 21120
    },
    "813106038": {
        "nombre": "PARKA RESISTENCIA VERANO",
        "precio": 28800
    },
    "813106039": {
        "nombre": "ROMPEVIENTO RESISTENICA",
        "precio": 65800
    },
    "813106040": {
        "nombre": "CAMPERA INFLABLE ELISA",
        "precio": 23690
    },
    "813106041": {
        "nombre": "CAMPERA SARA MATELASEADA",
        "precio": 33810
    },
    "813106042": {
        "nombre": "BOMBER MIRIAM",
        "precio": 29160
    },
    "813106043": {
        "nombre": "CAMPERA MATELASEADA ALMENDRO",
        "precio": 31970
    },
    "813102002": {
        "nombre": "CAMISA SUREÑA",
        "precio": 110400
    },
    "813106044": {
        "nombre": "CARDIGAN AMARU",
        "precio": 31930
    },
    "813106045": {
        "nombre": "TRENCH MONTERO",
        "precio": 41050
    },
    "813106046": {
        "nombre": "TAPADO CRUZADO MIRANDA",
        "precio": 21120
    },
    "813106047": {
        "nombre": "TRENCH CON LAZO OLIVIA",
        "precio": 24650
    },
    "813106048": {
        "nombre": "CHAQUETA MAGDALENA",
        "precio": 48000
    },
    "813106051": {
        "nombre": "CHALECO TOMILLO",
        "precio": 43660
    },
    "813106052": {
        "nombre": "TAPADO ERMELINDA",
        "precio": 51750
    },
    "813106053": {
        "nombre": "TAPADO VIOLETA",
        "precio": 88550
    },
    "813106054": {
        "nombre": "CAMISACO MARGARITA",
        "precio": 45540
    },
    "813106055": {
        "nombre": "TRENCH MAITENA",
        "precio": 43700
    },
    "813106056": {
        "nombre": "SACON MURIEL",
        "precio": 58310
    },
    "813106057": {
        "nombre": "PARKA OMARA",
        "precio": 83500
    },
    "813106058": {
        "nombre": "PILOTIN MAR DEL PLATA",
        "precio": 79400
    },
    "813106059": {
        "nombre": "TRENCH CON LAZO NOELIA",
        "precio": 50950
    },
    "813106060": {
        "nombre": "TRENCH CON LAZO NOELIA",
        "precio": 59110
    },
    "813106061": {
        "nombre": "BLAZER MAGNOLIA",
        "precio": 208500
    },
    "813106049": {
        "nombre": "CAMISACO MARCELINA",
        "precio": 42600
    },
    "813106050": {
        "nombre": "TRENCH ROMINA",
        "precio": 47100
    },
    "813106062": {
        "nombre": "CHALECO INFLABLE LUNA",
        "precio": 26220
    },
    "813106063": {
        "nombre": "CAMISACO MARGARITA",
        "precio": 117900
    },
    "813106064": {
        "nombre": "CAPA AZALEA",
        "precio": 37150
    },
    "812525010": {
        "nombre": "PANTALÓN MARTINA",
        "precio": 81900
    },
    "812525011": {
        "nombre": "PANTALÓN GUADALUPE",
        "precio": 90900
    },
    "812525012": {
        "nombre": "PANTALÓN BRENDA",
        "precio": 82500
    },
    "812525013": {
        "nombre": "PANTALÓN EVELYN",
        "precio": 140000
    },
    "812521000": {
        "nombre": "PANTALÓN GRECIA",
        "precio": 103000
    },
    "812521001": {
        "nombre": "BERMUDA GRECIA",
        "precio": 69000
    },
    "812521002": {
        "nombre": "PANTALÓN MARIA ELISA",
        "precio": 86300
    },
    "812106094": {
        "nombre": "PANTALÓN ARRAYÁN",
        "precio": 95000
    },
    "812106095": {
        "nombre": "PANTALÓN JULIETA",
        "precio": 79500
    },
    "812521003": {
        "nombre": "VESTIDO MORA",
        "precio": 133400
    },
    "812106098": {
        "nombre": "BERMUDA TERESITA",
        "precio": 49500
    },
    "812106024": {
        "nombre": "BABUCHA HORTENSIA SEDA TEXTURADA",
        "precio": 12120
    },
    "812106049": {
        "nombre": "BABUCHA HORTENSIA",
        "precio": 9480
    },
    "812106050": {
        "nombre": "PANTALÓN LORENZA",
        "precio": 17900
    },
    "812106051": {
        "nombre": "PANTALÓN KAKILA",
        "precio": 8860
    },
    "812106052": {
        "nombre": "PANTALÓN KAKILA",
        "precio": 10680
    },
    "812122203": {
        "nombre": "PANTALÓN EMILIA",
        "precio": 76900
    },
    "812122204": {
        "nombre": "PANTALÓN ERNESTINA",
        "precio": 66800
    },
    "812106087": {
        "nombre": "PANTALÓN MALVA",
        "precio": 89700
    },
    "812106089": {
        "nombre": "PANTALÓN JULIA SASTRERO",
        "precio": 145000
    },
    "812106090": {
        "nombre": "PANTALÓN JULIA TWILL",
        "precio": 130000
    },
    "812106092": {
        "nombre": "PANTALÓN MORA",
        "precio": 62000
    },
    "812122214": {
        "nombre": "PANTALÓN CAMILA BULL",
        "precio": 115000
    },
    "812106091": {
        "nombre": "PANTALÓN CAMPANILLA",
        "precio": 125000
    },
    "812106081": {
        "nombre": "PANTALÓN AZALEA",
        "precio": 120000
    },
    "812106082": {
        "nombre": "PANTALÓN MARGARITA SASTRERO",
        "precio": 125000
    },
    "812106083": {
        "nombre": "PANTALÓN ELISA",
        "precio": 119100
    },
    "812106084": {
        "nombre": "PANTALÓN CARGO SASTRERO KITTY",
        "precio": 130000
    },
    "812106026": {
        "nombre": "PANTALÓN FOTINIA CON FRUNCE CINTURA",
        "precio": 12720
    },
    "812106027": {
        "nombre": "BABUCHA HORTENSIA",
        "precio": 12720
    },
    "812106028": {
        "nombre": "PANTALÓN LAUREN",
        "precio": 14160
    },
    "812106029": {
        "nombre": "PANTALÓN KALILA LINO",
        "precio": 12960
    },
    "812106030": {
        "nombre": "PANTALÓN KALILA SEDA",
        "precio": 13320
    },
    "812106031": {
        "nombre": "PANTALÓN KALILA SATEN",
        "precio": 12720
    },
    "812106032": {
        "nombre": "PANTALÓN LORENZA ANCHO LINO",
        "precio": 14380
    },
    "812106033": {
        "nombre": "PANTALÓN LORENZA ANCHO SATEN",
        "precio": 13200
    },
    "812106034": {
        "nombre": "PANTALÓN LORENZA ANCHO RAYADA",
        "precio": 13600
    },
    "812106035": {
        "nombre": "PANTALÓN MINERVA SEDA RAYADA",
        "precio": 13560
    },
    "812106036": {
        "nombre": "PANTALÓN MINERVA LINO",
        "precio": 13440
    },
    "812106037": {
        "nombre": "PANTALÓN MINERVA SATEN",
        "precio": 12480
    },
    "812106038": {
        "nombre": "BERMUDA HELENA (CONJUNTO HELENA) LINO",
        "precio": 8640
    },
    "812106039": {
        "nombre": "BERMUDA HELENA (CONJUNTO HELENA) SATEN",
        "precio": 7680
    },
    "812106040": {
        "nombre": "PANTALÓN KALILA VOILE FLOW",
        "precio": 12720
    },
    "812106041": {
        "nombre": "PANTALÓN LORENZA ANCHO VOILE FLOW",
        "precio": 13200
    },
    "812106042": {
        "nombre": "PANTALÓN MINERVA VOILE FLOW",
        "precio": 12240
    },
    "812106043": {
        "nombre": "BERMUDA HELENA (CONJUNTO HELENA) VOILE FLOW",
        "precio": 7680
    },
    "812106062": {
        "nombre": "PANTALÓN SASTRERO ORNELLA",
        "precio": 91300
    },
    "812106085": {
        "nombre": "PANTALÓN CARGO KITTY",
        "precio": 105000
    },
    "812106064": {
        "nombre": "PANTALÓN MELISA",
        "precio": 29790
    },
    "812106065": {
        "nombre": "FALDA JOSEFINA",
        "precio": 28980
    },
    "812106066": {
        "nombre": "FALDA JOSEFINA",
        "precio": 22540
    },
    "812106067": {
        "nombre": "BABUCHA HORTENSIA BENGALINA",
        "precio": 59100
    },
    "812106068": {
        "nombre": "BABUCHA HORTENSIA",
        "precio": 25720
    },
    "812106069": {
        "nombre": "PANTALÓN CAMELIA",
        "precio": 91800
    },
    "812106063": {
        "nombre": "PANTALÓN TRINIDAD",
        "precio": 89500
    },
    "812106070": {
        "nombre": "PANTALÓN ERNESTINA",
        "precio": 55300
    },
    "812106071": {
        "nombre": "PANTALÓN MELISA",
        "precio": 125000
    },
    "812106072": {
        "nombre": "PANTALÓN MELISA",
        "precio": 82600
    },
    "812106073": {
        "nombre": "SHORT AZUCENA",
        "precio": 18000
    },
    "812106074": {
        "nombre": "PANTALÓN CARGO FLORA",
        "precio": 48200
    },
    "812122216": {
        "nombre": "PANTALÓN POSADAS DENIM",
        "precio": 105000
    },
    "812122217": {
        "nombre": "PANTALÓN POSADAS BULL",
        "precio": 110000
    },
    "812122218": {
        "nombre": "PANTALÓN JARA",
        "precio": 99000
    },
    "812122219": {
        "nombre": "PANTALÓN CAMILA DENIM",
        "precio": 115000
    },
    "812122220": {
        "nombre": "PANTALÓN NARDO",
        "precio": 125000
    },
    "812122221": {
        "nombre": "PANTALÓN JARA BULL",
        "precio": 95000
    },
    "812122222": {
        "nombre": "PANTALÓN BELLA",
        "precio": 99500
    },
    "812122223": {
        "nombre": "SHORT INDIANA",
        "precio": 79500
    },
    "812142000": {
        "nombre": "PANTALÓN LAUREN PALAZO",
        "precio": 13420
    },
    "812142001": {
        "nombre": "PANTALÓN FOTINIA CON FRUNCE CINTURA",
        "precio": 16900
    },
    "812142002": {
        "nombre": "BABUCHA HORTENSIA SIMIL CUERO",
        "precio": 5630
    },
    "812160000": {
        "nombre": "PANTALÓN JULIA ESPIGA",
        "precio": 135000
    },
    "812134000": {
        "nombre": "PANTALÓN MUNA",
        "precio": 350000
    },
    "812506029": {
        "nombre": "PANTALÓN FLORA CARGO",
        "precio": 70800
    },
    "811142002": {
        "nombre": "REMERON ARANDANO",
        "precio": 2650
    },
    "811142003": {
        "nombre": "BLUSA ARCE MANGA RANGLAN",
        "precio": 7990
    },
    "811142004": {
        "nombre": "BLUSA OLMO MANGA 3/4",
        "precio": 8400
    },
    "811142005": {
        "nombre": "BLUSA LAVANDA MANGA CORTA",
        "precio": 8280
    },
    "811142006": {
        "nombre": "VESTIDO EMMA",
        "precio": 3750
    },
    "811142007": {
        "nombre": "MONO QUEJIGO",
        "precio": 5960
    },
    "811142008": {
        "nombre": "BLUSA CANDELA",
        "precio": 76600
    },
    "811142009": {
        "nombre": "CAMISA LUISINA",
        "precio": 69500
    },
    "811143001": {
        "nombre": "SACO CORTO CRUZADO ESMERALDA",
        "precio": 151500
    },
    "811149001": {
        "nombre": "BLUSA ANGELADA PLUMETI",
        "precio": 72900
    },
    "811160000": {
        "nombre": "CHALECO AZALEA ESPIGA",
        "precio": 135000
    },
    "811148021": {
        "nombre": "BLUSA TULIPAN",
        "precio": 69900
    },
    "811520137": {
        "nombre": "BLUSA MALENA",
        "precio": 77200
    },
    "811521008": {
        "nombre": "CHALECO GRECIA",
        "precio": 118000
    },
    "811525012": {
        "nombre": "CAMISA INDIANA",
        "precio": 70700
    },
    "811525013": {
        "nombre": "MONO FELICIANA",
        "precio": 111800
    },
    "811506008": {
        "nombre": "VESTIDO CAMISERO JUJUY",
        "precio": 81200
    },
    "811166068": {
        "nombre": "BLUSA MICAELA",
        "precio": 30750
    },
    "811166069": {
        "nombre": "VESTIDO CLARA",
        "precio": 81500
    },
    "811540005": {
        "nombre": "SACO CORTO CRUZADO ESMERALDA",
        "precio": 151500
    },
    "811544111": {
        "nombre": "BLUSA SORAYA",
        "precio": 54400
    },
    "812101002": {
        "nombre": "PANTALÓN ROCIO CHINO",
        "precio": 65900
    },
    "812101003": {
        "nombre": "PANTALÓN CARGO JURAMENTO",
        "precio": 82400
    },
    "812101005": {
        "nombre": "PANTALÓN GUADALUPE GABARDINA FLAME",
        "precio": 79800
    },
    "811632134": {
        "nombre": "CAMPERA SAFORCADA M.REVERS.",
        "precio": 4800
    },
    "812102000": {
        "nombre": "FALDA JAZMIN",
        "precio": 73200
    },
    "812102001": {
        "nombre": "FALDA CLEMENTINA",
        "precio": 73300
    },
    "811517001": {
        "nombre": "VESTIDO JEANERO LUISA",
        "precio": 68100
    },
    "811536000": {
        "nombre": "MONO FELICIANA",
        "precio": 119900
    },
    "811536003": {
        "nombre": "REMERA AMALIA ESCOTE EN V",
        "precio": 68000
    },
    "812101004": {
        "nombre": "SHORT LUCIANA",
        "precio": 65000
    },
    "811528001": {
        "nombre": "BLUSA ROBALBA",
        "precio": 53990
    },
    "811543003": {
        "nombre": "BERMUDA INGRID",
        "precio": 29990
    },
    "811543004": {
        "nombre": "BERMUDA INGRID",
        "precio": 29990
    },
    "811543005": {
        "nombre": "BLUSA AMELIA LINO LISO",
        "precio": 13680
    },
    "811543006": {
        "nombre": "BLUSA AMELIA LINO RAYADO",
        "precio": 38900
    },
    "811543007": {
        "nombre": "CAMISACO HILDA LINO",
        "precio": 41650
    },
    "811543008": {
        "nombre": "CAMISACO HILDA",
        "precio": 41650
    },
    "811543009": {
        "nombre": "MUSCULOSA LAUREANA",
        "precio": 25300
    },
    "811543010": {
        "nombre": "MUSCULOSA SONIA LINO",
        "precio": 35200
    },
    "811543011": {
        "nombre": "MUSCULOSA SONIA",
        "precio": 33700
    },
    "811543012": {
        "nombre": "VESTIDO BRUNILDA",
        "precio": 36900
    },
    "811543013": {
        "nombre": "VESTIDO AINA",
        "precio": 40900
    },
    "811543014": {
        "nombre": "VESTIDO AIRA LINO RAYADO",
        "precio": 40900
    },
    "811543015": {
        "nombre": "VESTIDO CAMISERO PERLA LINO",
        "precio": 30600
    },
    "811543016": {
        "nombre": "VESTIDO CAMISERO PERLA",
        "precio": 59990
    },
    "811543018": {
        "nombre": "VESTIDO CAMISERO URSULA LINO RAYADO",
        "precio": 25990
    },
    "811543019": {
        "nombre": "VESTIDO IRENE",
        "precio": 41990
    },
    "811543020": {
        "nombre": "VESTIDO KAIRA",
        "precio": 18960
    },
    "811543021": {
        "nombre": "VESTIDO KAIRA LINO RAYADO",
        "precio": 19100
    },
    "811543022": {
        "nombre": "BLUSA BAHIA LINO",
        "precio": 72600
    },
    "811543017": {
        "nombre": "VESTIDO CAMISERO URSULA",
        "precio": 70000
    },
    "811543023": {
        "nombre": "BLUSA SILVESTRE",
        "precio": 84300
    },
    "811543024": {
        "nombre": "BLUSA ANGELADA LINO",
        "precio": 81700
    },
    "811543025": {
        "nombre": "MUSCULOSA SERENA",
        "precio": 74100
    },
    "811543026": {
        "nombre": "MUSCULOSA LIRIO",
        "precio": 73700
    },
    "811543027": {
        "nombre": "MONO CLARITA",
        "precio": 161800
    },
    "811543028": {
        "nombre": "VESTIDO ALEGRA",
        "precio": 132200
    },
    "811543029": {
        "nombre": "MONO SOLEADO",
        "precio": 147400
    },
    "811543030": {
        "nombre": "MONO SOLEADO LINO",
        "precio": 144800
    },
    "811543031": {
        "nombre": "CAMISA ALALI",
        "precio": 90000
    },
    "442173000": {
        "nombre": "PAÑUELO PELEGRINI 0,87X,087 HOMBRE",
        "precio": 340
    },
    "443122000": {
        "nombre": "PANTUFLA HOMBRE NEW TELA",
        "precio": 2330
    },
    "413106038": {
        "nombre": "CAMPERA SIMON",
        "precio": 185000
    },
    "413106039": {
        "nombre": "CAMPERA CARANDAY",
        "precio": 229500
    },
    "811543032": {
        "nombre": "BLUSA MARIA",
        "precio": 59400
    },
    "413106041": {
        "nombre": "CAMPARA MISIONES HOMBRE",
        "precio": 220000
    },
    "413102000": {
        "nombre": "CAMPERA TUCUMAN",
        "precio": 158500
    },
    "413102001": {
        "nombre": "CHALECO REVERSIBLE CHUBUT",
        "precio": 143900
    },
    "413122003": {
        "nombre": "CAMPERA RAMALLO GROO",
        "precio": 20300
    },
    "413122005": {
        "nombre": "CHALECO CAZADOR CIPRES (GROO)",
        "precio": 11380
    },
    "413122006": {
        "nombre": "CHALECO CAZADOR EPUYEN",
        "precio": 126900
    },
    "413122009": {
        "nombre": "CHAQUETA USPALLATA BULL",
        "precio": 157500
    },
    "413122010": {
        "nombre": "PARKA ROCA",
        "precio": 170000
    },
    "413122011": {
        "nombre": "CHALECO REVERSIBLE CHUBUT",
        "precio": 128600
    },
    "413122007": {
        "nombre": "CAMPERA SIMON",
        "precio": 149000
    },
    "413122008": {
        "nombre": "CHAQUETA PALERMO",
        "precio": 125000
    },
    "413106033": {
        "nombre": "PARKA AIKEN COATING SUEDE// NEW",
        "precio": 117400
    },
    "413106034": {
        "nombre": "CHAQUETA AMAICHA",
        "precio": 160900
    },
    "413122012": {
        "nombre": "CHALECO CAZADOR EPUYEN",
        "precio": 144000
    },
    "413106035": {
        "nombre": "CAMPERA TUCUMAN GAMUZADA",
        "precio": 154700
    },
    "413106036": {
        "nombre": "CHAQUETA USPALLATA PILOTIN",
        "precio": 159400
    },
    "413134000": {
        "nombre": "CHAQUETA EL CERRO",
        "precio": 471800
    },
    "413134001": {
        "nombre": "CHAQUETA URITORCO",
        "precio": 432800
    },
    "413134002": {
        "nombre": "CAMPERA PAMPEANA",
        "precio": 597500
    },
    "413134003": {
        "nombre": "CAMPERA TANDIL",
        "precio": 460000
    },
    "413134004": {
        "nombre": "CAMPERA ARECO",
        "precio": 459300
    },
    "413134005": {
        "nombre": "CHALECO MADARIAGA",
        "precio": 484500
    },
    "413142000": {
        "nombre": "BOMBER CASTAÑO (NYLON)",
        "precio": 2640
    },
    "413142001": {
        "nombre": "ROMPEVIENTO JACARANDÁ",
        "precio": 98200
    },
    "413142002": {
        "nombre": "CHALECO PALMIRA NYLON",
        "precio": 72000
    },
    "413142003": {
        "nombre": "PARKA MEMORY",
        "precio": 9500
    },
    "413142004": {
        "nombre": "CAMPERA ESPINO INFLABLE NYLON",
        "precio": 8100
    },
    "413142005": {
        "nombre": "CAMPERA INFLABLE ESPINO MICROFIBRA",
        "precio": 32780
    },
    "413142006": {
        "nombre": "CHALECO COLON NUEVO",
        "precio": 145000
    },
    "413142007": {
        "nombre": "ROMPEVIENTO TALACASTO",
        "precio": 154400
    },
    "413142008": {
        "nombre": "CHALECO USPALLATA",
        "precio": 151900
    },
    "413143001": {
        "nombre": "TRENCH LENGA HOMBRE PAÑO",
        "precio": 191200
    },
    "413143002": {
        "nombre": "SACO ARTURO",
        "precio": 144200
    },
    "413143003": {
        "nombre": "TAPADO LENGA",
        "precio": 173700
    },
    "413152000": {
        "nombre": "CHALECO CUYO DE RIPSTOP",
        "precio": 4800
    },
    "413152002": {
        "nombre": "CHALECO ACEBAL RIP STOP CAMUFLADO",
        "precio": 4800
    },
    "413154000": {
        "nombre": "CHALECO ACEBAL SIMIL GAMUZA",
        "precio": 20950
    },
    "413154001": {
        "nombre": "CAMPERA CLÁSICA CUELLO LANA SIMIL GAMUZA",
        "precio": 4500
    },
    "413518000": {
        "nombre": "CHALECO CAZADOR EPUYEN",
        "precio": 105900
    },
    "413543000": {
        "nombre": "CAMISACO EL DORADILLO",
        "precio": 103100
    },
    "413101002": {
        "nombre": "CHALECO ACEBAL REVERSIBLE",
        "precio": 160500
    },
    "413101005": {
        "nombre": "CAMISACO JARAMILLO ANTI/DESGARRO",
        "precio": 1500
    },
    "413101007": {
        "nombre": "CAMPERA RAMALLO GABARDINA",
        "precio": 145000
    },
    "413101008": {
        "nombre": "CHALECO CUYO  REVERSIBLE GABARDINA",
        "precio": 1450
    },
    "413101011": {
        "nombre": "CAMPERA COLORADO GABARDINA",
        "precio": 1660
    },
    "413101012": {
        "nombre": "CHALECO PESCADOR ABEDUL (GABARDINA)",
        "precio": 27030
    },
    "413101013": {
        "nombre": "CHALECO CAZADOR CIPRES (GABARDINA)",
        "precio": 19800
    },
    "413101015": {
        "nombre": "PARKA HOMBRE GABARDINA",
        "precio": 4650
    },
    "413101016": {
        "nombre": "CHAQUETA ANDES GABARDINA",
        "precio": 140000
    },
    "413101003": {
        "nombre": "PARKA GLACIAR HOMBRE GABARDINA",
        "precio": 19000
    },
    "413101004": {
        "nombre": "CAMISACO JARAMILLO GABARDINA C/VIYELA",
        "precio": 4900
    },
    "413101017": {
        "nombre": "CAMPERA RAMALLO GABARDINA C/ GUATA",
        "precio": 7630
    },
    "413101018": {
        "nombre": "CHAQUETA INKA GABARDINA VERANO",
        "precio": 16470
    },
    "413101019": {
        "nombre": "PARKA AIKEN GABARDINA",
        "precio": 18600
    },
    "413101020": {
        "nombre": "CHAQUETA CON CARTERON TIMBÓ  NUEVO",
        "precio": 16060
    },
    "413101021": {
        "nombre": "CAMISACO ALBARILLO",
        "precio": 58200
    },
    "413101022": {
        "nombre": "CAMPERA RAMALLO VERANO",
        "precio": 158500
    },
    "413101023": {
        "nombre": "CHALECO ACEBAL VERANO",
        "precio": 57940
    },
    "413101025": {
        "nombre": "CAZADORA RIO NEGRO",
        "precio": 35760
    },
    "413101026": {
        "nombre": "SAFARI LOS ANDES",
        "precio": 122800
    },
    "413101027": {
        "nombre": "CAMPERA TUCUMAN",
        "precio": 143600
    },
    "413101029": {
        "nombre": "CHAQUETA BENJAMIN",
        "precio": 74300
    },
    "413101028": {
        "nombre": "SAFARI ALTARES",
        "precio": 79200
    },
    "413101030": {
        "nombre": "CHAQUETA IGNACIO",
        "precio": 73000
    },
    "412543000": {
        "nombre": "PANTALÓN EL DORADILLO",
        "precio": 106900
    },
    "412543001": {
        "nombre": "BERMUDA ORESTE LINO",
        "precio": 90700
    },
    "413106016": {
        "nombre": "PARKA AIKEN COATING SUEDE// NEW",
        "precio": 46250
    },
    "413106017": {
        "nombre": "CHALECO NUEVO ANKALLI NYLON RAINY COATINGS",
        "precio": 20900
    },
    "413106018": {
        "nombre": "CHALECO NUEVO ANKALLI NYLON RAINY",
        "precio": 20400
    },
    "413106020": {
        "nombre": "CHALECO PARAISO REVERSIBLE",
        "precio": 125000
    },
    "413106021": {
        "nombre": "CHALECO INFLABLE EBANO",
        "precio": 88600
    },
    "413106022": {
        "nombre": "CHALECO LEÑADOR REVERSIBLE",
        "precio": 19800
    },
    "413106023": {
        "nombre": "BOMBER CALAFATE",
        "precio": 26880
    },
    "413106024": {
        "nombre": "INFLABLE NEUQUEN CON CAPUCHA",
        "precio": 40480
    },
    "413106025": {
        "nombre": "CAMPERA COLON",
        "precio": 79700
    },
    "413106026": {
        "nombre": "CHALECO COLON",
        "precio": 66200
    },
    "413106027": {
        "nombre": "GABAN IGUAZU",
        "precio": 73240
    },
    "412506017": {
        "nombre": "JOGGER HOMBRE RENATO",
        "precio": 82500
    },
    "412122011": {
        "nombre": "CARGO CHASCOMUS",
        "precio": 105000
    },
    "411631134": {
        "nombre": "CAMPERA RAMALLO CLASICA CON CIERRE C.VAC",
        "precio": 6200
    },
    "411633134": {
        "nombre": "CAMPERA RAMALLO H.C.SEMITERM.",
        "precio": 111320
    },
    "411711134": {
        "nombre": "CHALECO ACEBAL H.REVERSIBLE",
        "precio": 57940
    },
    "412101128": {
        "nombre": "BERMUDA ORESTE",
        "precio": 79000
    },
    "411134001": {
        "nombre": "PANTUFLA H.C.VACUNO",
        "precio": 51990
    },
    "811139114": {
        "nombre": "BLUSA OLMO",
        "precio": 29650
    },
    "811139115": {
        "nombre": "MUSCULOSA LAUREANA",
        "precio": 9640
    },
    "811139116": {
        "nombre": "MUSCULOSA NADIA",
        "precio": 32000
    },
    "811122303": {
        "nombre": "CAMISA BRISA",
        "precio": 69500
    },
    "811122304": {
        "nombre": "CAMISA ORQUIDEA PLISADA",
        "precio": 79500
    },
    "811122305": {
        "nombre": "CAMISA OLGA VOILE",
        "precio": 59500
    },
    "811124034": {
        "nombre": "BLUSA AMARANTO",
        "precio": 64000
    },
    "811124035": {
        "nombre": "BLUSA MALENA RAYADA",
        "precio": 76800
    },
    "811124036": {
        "nombre": "CAMISOLA JULIETA RAYADA",
        "precio": 104200
    },
    "811134001": {
        "nombre": "MUSCULOSA MUNA",
        "precio": 199000
    },
    "811122232": {
        "nombre": "CAMISA RAQUEL",
        "precio": 52500
    },
    "811122233": {
        "nombre": "BLUSA ELENA",
        "precio": 52800
    },
    "811122234": {
        "nombre": "CAMISA BERNARDITA",
        "precio": 57200
    },
    "811122275": {
        "nombre": "CHALECO VENUS BULL",
        "precio": 105000
    },
    "811122276": {
        "nombre": "CHALECO VENUS DENIM",
        "precio": 105000
    },
    "811122277": {
        "nombre": "CAMISA OLIVOS CORDEROY",
        "precio": 110000
    },
    "811122279": {
        "nombre": "REMERA LUCIANA",
        "precio": 85000
    },
    "811122280": {
        "nombre": "CAMISA ORQUIDEA",
        "precio": 120000
    },
    "811122281": {
        "nombre": "CAMISA ORQUIDEA RAYADA",
        "precio": 93500
    },
    "811122282": {
        "nombre": "MONO CAMILA DENIM",
        "precio": 165000
    },
    "811122208": {
        "nombre": "CAMISA MARISA",
        "precio": 52200
    },
    "811122206": {
        "nombre": "BLUSA BAHIA",
        "precio": 32850
    },
    "811122207": {
        "nombre": "BLUSA MACARENA",
        "precio": 53200
    },
    "811122209": {
        "nombre": "CAMISOLA JULIETA",
        "precio": 110500
    },
    "811122210": {
        "nombre": "CAMISOLA JULIETA",
        "precio": 66700
    },
    "811122211": {
        "nombre": "MONO LARGO SELENA",
        "precio": 159000
    },
    "811122212": {
        "nombre": "VESTIDO JOSEFINA",
        "precio": 93200
    },
    "811122259": {
        "nombre": "BLUSA MARINA BRODERIE",
        "precio": 77800
    },
    "811122260": {
        "nombre": "MUSCULOSA SERENA BRODERIE",
        "precio": 72100
    },
    "811122261": {
        "nombre": "BLUSA MICAELA",
        "precio": 77500
    },
    "811122162": {
        "nombre": "CAMISOLA VERBENA BRODERIE",
        "precio": 132300
    },
    "811106270": {
        "nombre": "MUSCULOSA ROMA",
        "precio": 64500
    },
    "811106271": {
        "nombre": "MUSCULOSA CLAROMECO",
        "precio": 65500
    },
    "811122262": {
        "nombre": "CAMISOLA VERBENA",
        "precio": 50400
    },
    "811106272": {
        "nombre": "CAMISOLA SELVA",
        "precio": 111900
    },
    "811106273": {
        "nombre": "MONO LUNA",
        "precio": 113900
    },
    "811106266": {
        "nombre": "BLUSA CINTIA",
        "precio": 56500
    },
    "811106267": {
        "nombre": "BLUSA CARMELA",
        "precio": 55100
    },
    "811106058": {
        "nombre": "MUSCULOSA C NEWÉN SIMIL/PTO ROMA",
        "precio": 2820
    },
    "811106231": {
        "nombre": "MONO AMANKAYA",
        "precio": 88900
    },
    "811106232": {
        "nombre": "MONO CORTO MERLINA",
        "precio": 65000
    },
    "811106233": {
        "nombre": "MONO CORTO MERLINA",
        "precio": 62000
    },
    "811106234": {
        "nombre": "MUSCULOSA MORA",
        "precio": 25300
    },
    "811106235": {
        "nombre": "MUSCULOSA MORA",
        "precio": 27900
    },
    "811106236": {
        "nombre": "TUNICA MARGARITA",
        "precio": 50300
    },
    "811106237": {
        "nombre": "VESTIDO ALEXIA",
        "precio": 61800
    },
    "811106238": {
        "nombre": "VESTIDO ALEXIA",
        "precio": 37600
    },
    "811106239": {
        "nombre": "VESTIDO JORGELINA",
        "precio": 82000
    },
    "811106240": {
        "nombre": "VESTIDO ROMA",
        "precio": 88000
    },
    "811106291": {
        "nombre": "POLERA CLOE",
        "precio": 68000
    },
    "811106292": {
        "nombre": "MUSCULOSA FRANCISCA",
        "precio": 49500
    },
    "811106293": {
        "nombre": "REMERA NARCISA",
        "precio": 49500
    },
    "811106294": {
        "nombre": "BLUSA FLORENCIA",
        "precio": 59500
    },
    "811106295": {
        "nombre": "CAMISA CAMELIA",
        "precio": 59500
    },
    "811106281": {
        "nombre": "CHALECO AZALEA SUEDE",
        "precio": 125000
    },
    "811106280": {
        "nombre": "CHALECO AZALEA NAPALIZADO",
        "precio": 240000
    },
    "811106282": {
        "nombre": "REMERA BEGONIA",
        "precio": 58500
    },
    "811106283": {
        "nombre": "MUSCULOSA AMAPOLA",
        "precio": 56000
    },
    "811106284": {
        "nombre": "REMERA LUCIANA PELO DE MONO",
        "precio": 79500
    },
    "811106285": {
        "nombre": "BLUSA ROSA",
        "precio": 91000
    },
    "811106286": {
        "nombre": "CAMISA CALA",
        "precio": 10500
    },
    "811106287": {
        "nombre": "CAMISA CLAVEL",
        "precio": 90000
    },
    "811106288": {
        "nombre": "CAMISA NARCISO",
        "precio": 105000
    },
    "811106289": {
        "nombre": "CAMISA MALVA",
        "precio": 120000
    },
    "811106225": {
        "nombre": "VESTIDO CAMILA",
        "precio": 29560
    },
    "811106226": {
        "nombre": "BLUSA BEGOÑA",
        "precio": 65500
    },
    "811106223": {
        "nombre": "VESTIDO ISABEL",
        "precio": 55900
    },
    "811106224": {
        "nombre": "VESTIDO PETUNIA",
        "precio": 26680
    },
    "811106227": {
        "nombre": "BLUSA GRETA",
        "precio": 22770
    },
    "811106228": {
        "nombre": "BLUSA ROSAURA",
        "precio": 30720
    },
    "811106229": {
        "nombre": "BLUSA ANAHI",
        "precio": 58600
    },
    "811106191": {
        "nombre": "VESTIDO ALEXIA FANTASIA",
        "precio": 20660
    },
    "811106192": {
        "nombre": "VESTIDO BRUNILDA",
        "precio": 38500
    },
    "811106193": {
        "nombre": "VESTIDO FILIPA",
        "precio": 30000
    },
    "811106194": {
        "nombre": "VESTIDO FILIPA FANTASIA",
        "precio": 19970
    },
    "811106195": {
        "nombre": "VESTIDO ROMA FANTASIA",
        "precio": 23400
    },
    "811106090": {
        "nombre": "BLUSA ARCE",
        "precio": 8400
    },
    "811106091": {
        "nombre": "BLUSA OLMO MANGA 3/4",
        "precio": 8880
    },
    "811106092": {
        "nombre": "BLUSA LAVANDA MANGA CORTA",
        "precio": 8640
    },
    "811106093": {
        "nombre": "VESTIDO ELEONORA SATEN",
        "precio": 15960
    },
    "811106094": {
        "nombre": "VESTIDO ELEONORA RAYON",
        "precio": 16680
    },
    "811106095": {
        "nombre": "VESTIDO ELEONORA CREPPE",
        "precio": 16680
    },
    "811106096": {
        "nombre": "      VESTIDO JUSTINA (CRUZADO) CREPE",
        "precio": 18000
    },
    "811106097": {
        "nombre": "VESTIDO JUSTINA (CRUZADO) SATEN",
        "precio": 16560
    },
    "811106098": {
        "nombre": "      VESTIDO JUSTINA (CRUZADO) RAYON",
        "precio": 17280
    },
    "811106099": {
        "nombre": "VESTIDO REMANSO",
        "precio": 11040
    },
    "811106100": {
        "nombre": "VESTIDO AMAPOLA (DOBLE CREPPE)",
        "precio": 14160
    },
    "811106101": {
        "nombre": "VESTIDO ANASTASIA (MANGA CAMPANA) SATEN",
        "precio": 13420
    },
    "811106102": {
        "nombre": "VESTIDO ANASTASIA (MANGA CAMPANA) RAYON",
        "precio": 13890
    },
    "811106103": {
        "nombre": "VESTIDO LARGO ENRIQUETA CREPPE",
        "precio": 16080
    },
    "811106104": {
        "nombre": "VESTIDO LARGO ENRIQUETA RAYON",
        "precio": 18480
    },
    "811106105": {
        "nombre": "  VESTIDO LARGO ENRIQUETA FANTASIA",
        "precio": 12220
    },
    "811106106": {
        "nombre": "MUSCULOSA HELENA (CONJUNTO HELENA) LINO",
        "precio": 7850
    },
    "811106107": {
        "nombre": "MUSCULOSA HELENA (CONJUNTO HELENA) SATEN",
        "precio": 7680
    },
    "811106108": {
        "nombre": "BLUSA FILOMENA",
        "precio": 9240
    },
    "811106109": {
        "nombre": "MUSCULOSA ALBA CON FRUNCE",
        "precio": 9340
    },
    "811106110": {
        "nombre": "MUSCULOSA REGINA( TIRA EN ESCOTE)",
        "precio": 7680
    },
    "811106111": {
        "nombre": "MUSCULOSA TERESA ( BASICA) SATEN",
        "precio": 7990
    },
    "811106112": {
        "nombre": "MUSCULOSA TERESA ( BASICA) LINO",
        "precio": 8640
    },
    "811106113": {
        "nombre": "MUSCULOSA RENATA ( AMPLIA) SATEN",
        "precio": 8400
    },
    "811106114": {
        "nombre": "MUSCULOSA RENATA ( AMPLIA) RAYADA",
        "precio": 8640
    },
    "811106115": {
        "nombre": "VESTIDO ELEONORA VOILE FLOW",
        "precio": 15960
    },
    "811106116": {
        "nombre": "VESTIDO JUSTINA (CRUZADO) VOILE FLOW",
        "precio": 16560
    },
    "811106117": {
        "nombre": "VESTIDO ANASTASIA (MANGA CAMPANA) VOILE FLOW",
        "precio": 13420
    },
    "811106118": {
        "nombre": "MUSCULOSA HELENA (CONJUNTO HELENA) VOILE FLOW",
        "precio": 7680
    },
    "811106119": {
        "nombre": "BLUSA FILOMENA VOILE FLOW",
        "precio": 9240
    },
    "811106120": {
        "nombre": "MUSCULOSA ALBA CON FRUNCE VOILE FLOW",
        "precio": 9340
    },
    "811106121": {
        "nombre": "MUSCULOSA REGINA( TIRA EN ESCOTE) VOILE FLOW",
        "precio": 7680
    },
    "811106122": {
        "nombre": "MUSCULOSA TERESA ( BASICA) VOILE FLOW",
        "precio": 7990
    },
    "811106123": {
        "nombre": "MUSCULOSA RENATA ( AMPLIA) VOILE FLOW",
        "precio": 8400
    },
    "811106144": {
        "nombre": "PONCHO OLGA",
        "precio": 8640
    },
    "811106145": {
        "nombre": "PONCHO OLGA",
        "precio": 8880
    },
    "811106146": {
        "nombre": "BLUSA AGATA",
        "precio": 6940
    },
    "811106147": {
        "nombre": "BLUSA AGATA RT",
        "precio": 6990
    },
    "811106148": {
        "nombre": "BLUSA RITA RV",
        "precio": 52800
    },
    "811106186": {
        "nombre": "BLUSA ARCE FANTASIA",
        "precio": 17300
    },
    "811106187": {
        "nombre": "BLUSA OLMO FANTASIA",
        "precio": 8990
    },
    "811106188": {
        "nombre": "MUSCULOSA LUISINA FANTASIA",
        "precio": 8880
    },
    "811106189": {
        "nombre": "MUSCULOSA AVA FANTASIA",
        "precio": 32500
    },
    "811106185": {
        "nombre": "BLUSA ARCE",
        "precio": 39900
    },
    "811106190": {
        "nombre": "MUSCULOSA LUISINA",
        "precio": 22100
    },
    "811106149": {
        "nombre": "BLUSA RITA RT",
        "precio": 8520
    },
    "811106150": {
        "nombre": "BLUSA RAQUEL RV",
        "precio": 24330
    },
    "811106151": {
        "nombre": "BLUSA RAQUEL RT",
        "precio": 8640
    },
    "811106152": {
        "nombre": "CAMISOLA AIKA RV",
        "precio": 9990
    },
    "811106153": {
        "nombre": "VESTIDO FELISA RV",
        "precio": 25000
    },
    "811106154": {
        "nombre": "VESTIDO FELISA RT",
        "precio": 12720
    },
    "811106155": {
        "nombre": "BLUSA ELIANA RV",
        "precio": 8160
    },
    "811106156": {
        "nombre": "BLUSA ELIANA RT",
        "precio": 7990
    },
    "811106157": {
        "nombre": "REMERON ALICIA RV",
        "precio": 6960
    },
    "811106158": {
        "nombre": "REMERON ALICIA RT",
        "precio": 7080
    },
    "811106159": {
        "nombre": "CAMISOLA ISADORA RV",
        "precio": 8160
    },
    "811106160": {
        "nombre": "CAMISOLA ISADORA RT",
        "precio": 8160
    },
    "811106161": {
        "nombre": "MONO CARMELA RT",
        "precio": 13680
    },
    "811106162": {
        "nombre": "MONO CARMELA RV",
        "precio": 13440
    },
    "811106163": {
        "nombre": "VESTIDO LARGO CAMISERO LOLA RV",
        "precio": 20500
    },
    "811106164": {
        "nombre": "BLUSA ARCE RT",
        "precio": 5990
    },
    "811106165": {
        "nombre": "BLUSA OLMO",
        "precio": 32100
    },
    "811106166": {
        "nombre": "BLUSA LAVANDA RT",
        "precio": 5990
    },
    "811106167": {
        "nombre": "CAMISOLA AIKA RT",
        "precio": 9990
    },
    "811106168": {
        "nombre": "VESTIDO LARGO CAMISERO LOLA RT",
        "precio": 13920
    },
    "811101001": {
        "nombre": "CAMISA ROSARIO M.COMB.GABARD.",
        "precio": 1800
    },
    "811104013": {
        "nombre": "CAMISA OLIVOS",
        "precio": 96400
    },
    "811104014": {
        "nombre": "CAMISA ROSARIO",
        "precio": 94100
    },
    "411122210": {
        "nombre": "CAMISA ARRAYAN BULL",
        "precio": 93600
    },
    "411101001": {
        "nombre": "CAMPERA RAMALLO H.COMB.GABARD.",
        "precio": 90000
    },
    "411106112": {
        "nombre": "CAMISA DONATO",
        "precio": 125900
    },
    "411106113": {
        "nombre": "CAMPERA SIMON LIVIANA",
        "precio": 174600
    },
    "411106114": {
        "nombre": "CAMISACO ANTONIO",
        "precio": 180000
    },
    "411104003": {
        "nombre": "CAMISA DE JEAN ARRAYAN",
        "precio": 99000
    },
    "411104004": {
        "nombre": "CAMISA DE JEAN ARRAYAN BC",
        "precio": 95000
    },
    "U13122000": {
        "nombre": "CAMPERA CRUZ",
        "precio": 210000
    },
    "U13122003": {
        "nombre": "CAMPERA LOBOS DENIM",
        "precio": 190000
    },
    "U13122004": {
        "nombre": "CAMPERA LOBOS BULL",
        "precio": 190000
    },
    "U13122002": {
        "nombre": "SACO CEDRÓN BULL",
        "precio": 125000
    },
    "U13122007": {
        "nombre": "CAMPERA LOBOS VERANO",
        "precio": 130000
    },
    "811166089": {
        "nombre": "MUSCULOSA LUPINA",
        "precio": 29000
    },
    "811511019": {
        "nombre": "REMERA LANTANA",
        "precio": 35000
    },
    "811166080": {
        "nombre": "REMERA GOLONDRINA",
        "precio": 23500
    },
    "811166081": {
        "nombre": "BLUSA CALANDRIA",
        "precio": 22600
    },
    "811166082": {
        "nombre": "BLUSA JILGUERA",
        "precio": 20300
    },
    "811166083": {
        "nombre": "MUSCULOSA PICABUEY",
        "precio": 25300
    },
    "811166084": {
        "nombre": "MUSCULOSA JACANA",
        "precio": 28800
    },
    "811166085": {
        "nombre": "MUSCULOSA MIRASOL",
        "precio": 21200
    },
    "811166086": {
        "nombre": "MUSCULOSA CARDENAL",
        "precio": 49500
    },
    "811166087": {
        "nombre": "BLUSA TENCA",
        "precio": 58700
    },
    "811166088": {
        "nombre": "VESTUDO TUCANELA",
        "precio": 46900
    },
    "812166067": {
        "nombre": "BERMUDA SIRRI",
        "precio": 68400
    },
    "812166068": {
        "nombre": "BERMUDA ZORZALA",
        "precio": 67900
    },
    "812106099": {
        "nombre": "PANTALÓN BRENDA",
        "precio": 80100
    },
    "812106100": {
        "nombre": "PANTALÓN POSADAS",
        "precio": 83100
    },
    "812106101": {
        "nombre": "POLLERA NALU",
        "precio": 79500
    },
    "413106044": {
        "nombre": "ROMPEVIENTO TIMBO",
        "precio": 127900
    },
    "413122013": {
        "nombre": "CHAQUETA SANTA CRUZ",
        "precio": 110000
    },
    "413122014": {
        "nombre": "CAMISACO RENZO",
        "precio": 130000
    },
    "412122213": {
        "nombre": "BERMUDA SANTA CRUZ",
        "precio": 69000
    },
    "412122214": {
        "nombre": "PANTALÓN SANTA CRUZ",
        "precio": 93600
    },
    "412122215": {
        "nombre": "BERMUDA CINCO SALTOS",
        "precio": 39100
    },
    "U13506000": {
        "nombre": "CAMPERA REMANSO BULL",
        "precio": 135000
    },
    "811106303": {
        "nombre": "CAMISA SANTA ROSA",
        "precio": 75000
    },
    "811106304": {
        "nombre": "MUSCULOSA GENARA",
        "precio": 70500
    },
    "811106305": {
        "nombre": "BLUSA MARIANELA",
        "precio": 81500
    },
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "813106093": {
        "nombre": "ROMPEVIENTO LARA",
        "precio": 152000
    },
<<<<<<< HEAD
=======
    "811106306": {
        "nombre": "VESTIDO MARIANELA LISO",
        "precio": 128000
    },
    "811106307": {
        "nombre": "VESTIDO MORA",
        "precio": 135000
    },
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    "813545000": {
        "nombre": "CHALECO PETRONA",
        "precio": 105000
    },
    "U13104000": {
        "nombre": "CAMPERA REMANSO",
<<<<<<< HEAD
        "precio": 135000
    },
    "412118009": {
        "nombre": "BERMUDA CINCO SALTOS",
        "precio": 52500
    },
    "412122213": {
        "nombre": "BERMUDA SANTA CRUZ",
        "precio": 69000
    },
    "412122214": {
        "nombre": "PANTALÓN SANTA CRUZ",
        "precio": 93600
    },
    "412122215": {
        "nombre": "BERMUDA CINCO SALTOS",
        "precio": 39100
    },
    "812106099": {
        "nombre": "PANTALÓN BRENDA",
        "precio": 80100
    },
    "812106100": {
        "nombre": "PANTALÓN POSADAS",
        "precio": 83100
    },
    "812106101": {
        "nombre": "POLLERA NALU",
        "precio": 79500
=======
        "precio": 135000
    },
    "811543033": {
        "nombre": "CAMISA NOEL",
        "precio": 133500
    },
    "811543034": {
        "nombre": "MUSCULOSA NOEL",
        "precio": 82500
    },
    "811543035": {
        "nombre": "VESTIDO NOEL",
        "precio": 162500
    },
    "811545000": {
        "nombre": "MUSCULOSA SOLANA",
        "precio": 75500
    },
    "811545001": {
        "nombre": "BLUSA PILAR LISA",
        "precio": 72000
    },
    "811545002": {
        "nombre": "BLUSA PILAR ESTAMPADA",
        "precio": 72500
    },
    "811545003": {
        "nombre": "CAMISA ALBA",
        "precio": 78500
    },
    "811545004": {
        "nombre": "VESTIDO MARIANELA ESTAMPADO",
        "precio": 103500
    },
    "811545005": {
        "nombre": "TUNICA GLORIA",
        "precio": 97500
    },
    "811545006": {
        "nombre": "VESTIDO MORA ESTAMPADO",
        "precio": 110000
    },
    "811545007": {
        "nombre": "VESTIDO NOA",
        "precio": 105000
    },
    "811545008": {
        "nombre": "VESTIDO ESMERALDA",
        "precio": 105000
    },
    "812104003": {
        "nombre": "PANTALON JARAMILLO DENIM",
        "precio": 124500
    },
    "812545004": {
        "nombre": "PANTALON PETRONA",
        "precio": 103500
    },
    "812545005": {
        "nombre": "PANTALON SOLANA",
        "precio": 100000
    },
    "812545006": {
        "nombre": "SHORT SOLANA",
        "precio": 75000
    },
    "813134056": {
        "nombre": "CAMPERA PAMPEANA MUJER",
        "precio": 543500
    },
    "811122324": {
        "nombre": "BLUSA CANDELA",
        "precio": 68500
    },
    "811520140": {
        "nombre": "BLUSA CANDELA RAYAS",
        "precio": 75000
    },
    "812106297": {
        "nombre": "PANTALON GRECIA SASTRERO ROSA",
        "precio": 91000
    },
    "812106299": {
        "nombre": "PANTALON MALENA",
        "precio": 87000
    },
    "812106300": {
        "nombre": "PANTALON MALENA",
        "precio": 94500
    },
    "812106298": {
        "nombre": "PANTALON BRENDA PIE DE POOL",
        "precio": 87500
    },
    "812506042": {
        "nombre": "PANTALON JARAMILLO",
        "precio": 119000
    },
    "812508000": {
        "nombre": "PANTALON BRENDA SASTRERO",
        "precio": 100000
    },
    "813143010": {
        "nombre": "CAMPERON LLAO LLAO",
        "precio": 159500
    },
    "411517000": {
        "nombre": "CHALECO HORNERO",
        "precio": 160000
    },
    "412513000": {
        "nombre": "BERMUDA SALTA",
        "precio": 105000
    },
    "412513001": {
        "nombre": "PANTALON SALTA",
        "precio": 132000
    },
    "413101032": {
        "nombre": "CHALECO REVERSIBLE USHUAIA",
        "precio": 164500
    },
    "413101034": {
        "nombre": "CAMPERA RAMALLO",
        "precio": 172500
    },
    "413122016": {
        "nombre": "CHALECO SANTIAGO",
        "precio": 116000
    },
    "413506000": {
        "nombre": "CHALECO SAFARI IBERA",
        "precio": 145500
    },
    "413506001": {
        "nombre": "CHAQUETA SAFARI MERLO",
        "precio": 158500
    },
    "413545000": {
        "nombre": "ROMPEVIENTO ALAMO",
        "precio": 159500
    },
    "811122323": {
        "nombre": "REMERA CEIBO RAYADA",
        "precio": 31500
    },
    "413101033": {
        "nombre": "CAMPERA USHUAIA",
        "precio": 166000
    },
    "811166090": {
        "nombre": "BLUSA JUSTINA",
        "precio": 45500
    },
    "811505005": {
        "nombre": "REMERA JARILLA",
        "precio": 42500
    },
    "811508011": {
        "nombre": "BLUSA ROSARIO",
        "precio": 31500
    },
    "811511020": {
        "nombre": "REMERA FELISA",
        "precio": 31500
    },
    "812122232": {
        "nombre": "PANTALON JACINTA",
        "precio": 97500
    },
    "811106302": {
        "nombre": "BLUSA FRESIA",
        "precio": 76000
    },
    "811142010": {
        "nombre": "CAMISA BONITA",
        "precio": 93000
    },
    "411118001": {
        "nombre": "BUZO CHUCUL C/CAPUCHA H.",
        "precio": 7060
    },
    "411118002": {
        "nombre": "BUZO RUSTICO EL PERDIDO",
        "precio": 1600
    },
    "411118003": {
        "nombre": "REMERA POLO LOZADA H.FRISA",
        "precio": 1700
    },
    "411122101": {
        "nombre": "REMERA POLO BERUTI RAY. H.M/C",
        "precio": 670
    },
    "411122102": {
        "nombre": "REMERA POLO PASTEUR RAY. H.M/C",
        "precio": 670
    },
    "411122026": {
        "nombre": "REMERA BENGOLEA H.LISA ESC.V-",
        "precio": 1200
    },
    "411138000": {
        "nombre": "REMERA POLO PAMPERO M/C H.",
        "precio": 2500
    },
    "811122102": {
        "nombre": "REMERA SANTA ROSA C-CANESU MUJER",
        "precio": 318
    },
    "811138000": {
        "nombre": "REMERA POLO PAMPERO MUJER .M/C",
        "precio": 920
    },
    "411505002": {
        "nombre": "REM. POLO SARMIENTO RAY H. M/C",
        "precio": 570
    },
    "411140002": {
        "nombre": "REMERA BENGOLEA H.LISA M/C",
        "precio": 1800
    },
    "411514103": {
        "nombre": "REMERA POLO LARREA RAY. H.M/C MELANGE",
        "precio": 550
    },
    "811514101": {
        "nombre": "REMERA DEL SUR M. M/C MELANGE",
        "precio": 318
    },
    "911118000": {
        "nombre": "BUZO HORNILLOS NIÑOS",
        "precio": 480
    },
    "911122103": {
        "nombre": "REMERA MARINERA N. M/C",
        "precio": 245
    },
    "911501002": {
        "nombre": "CANGURO MANCHAS N. CAMUFLADO",
        "precio": 760
    },
    "911501003": {
        "nombre": "BUZO MANCHA  N. CAMUFLADO",
        "precio": 1800
    },
    "912501010": {
        "nombre": "BUZO MANCHA  N. CAMUFLADO",
        "precio": 560
    },
    "811147020": {
        "nombre": "MUSCULOSA LLANURA",
        "precio": 33400
    },
    "811139119": {
        "nombre": "BUZO LITORAL OVZ",
        "precio": 76400
    },
    "811521012": {
        "nombre": "CAMISA MALENA TWILL",
        "precio": 92000
    },
    "811522249": {
        "nombre": "CAMISA MALENA RAYAS",
        "precio": 94500
    },
    "811525017": {
        "nombre": "CAMISA ORQUIDEA LISO",
        "precio": 93500
    },
    "811139120": {
        "nombre": "BUZO ALBA",
        "precio": 70200
    },
    "812139010": {
        "nombre": "SHORT PALMAR",
        "precio": 60900
    },
    "812139011": {
        "nombre": "JOGGING MORA",
        "precio": 74800
    },
    "812106078": {
        "nombre": "CALZA ARCE",
        "precio": 40900
    },
    "811122226": {
        "nombre": "REMERA ORQUIDEA",
        "precio": 38800
    },
    "812106079": {
        "nombre": "CALZA AUSTRAL",
        "precio": 52900
    },
    "811122227": {
        "nombre": "REMERA GARDENIA",
        "precio": 34300
    },
    "811122228": {
        "nombre": "REMERA PASIONARIA",
        "precio": 39200
    },
    "811122229": {
        "nombre": "REMERON HORTENSIA",
        "precio": 43300
    },
    "811106256": {
        "nombre": "MUSCULOSA MAREA",
        "precio": 33500
    },
    "411139005": {
        "nombre": "BUZO GRANADEROS",
        "precio": 67900
    },
    "411139006": {
        "nombre": "BUZO ARCOS OVZ",
        "precio": 74000
    },
    "411122184": {
        "nombre": "REMERA BELTRAN",
        "precio": 46600
    },
    "411122185": {
        "nombre": "REMERA MARMOL",
        "precio": 40300
    },
    "421154001": {
        "nombre": "BOTA CHIMBAS GAMUZA",
        "precio": 143800
    },
    "421134135": {
        "nombre": "ZAPATILLA BERCEO CUERO",
        "precio": 173500
    },
    "911118005": {
        "nombre": "BUZO ALAN FRISA RAY. ESTAMPADO",
        "precio": 10240
    },
    "911118006": {
        "nombre": "BUZO CAMILA FRISA FANTASIA",
        "precio": 800
    },
    "911122022": {
        "nombre": "REMERA LISA CON VOLADO EN V LISA",
        "precio": 600
    },
    "911122023": {
        "nombre": "REMERA CON VOALDO EN V TELA ESTAMPADA",
        "precio": 650
    },
    "911122024": {
        "nombre": "REMERA BASICA CON HOMBRO CAIDO",
        "precio": 530
    },
    "911122025": {
        "nombre": "REMERA CON VOLADOS ABAJO",
        "precio": 700
    },
    "911122026": {
        "nombre": "VESTIDO ABRIL M/L",
        "precio": 31800
    },
    "911122027": {
        "nombre": "REMERA MANGA RANGLAN COMBINADA",
        "precio": 530
    },
    "911122028": {
        "nombre": "BASICA RAYADA CON BORDADOR V",
        "precio": 595
    },
    "911122029": {
        "nombre": "REMERA BASICA LISA CON ESTAMPA",
        "precio": 3390
    },
    "911122030": {
        "nombre": "REMERA BASICA LISA CON ESTAMPA",
        "precio": 550
    },
    "911122031": {
        "nombre": "REMERA CON SOBREMANGA",
        "precio": 530
    },
    "911106004": {
        "nombre": "REMERA DEPORTIVA",
        "precio": 1800
    },
    "911106005": {
        "nombre": "REMERA DEPORTIVA",
        "precio": 2200
    },
    "911106006": {
        "nombre": "SWEATER MALENA con volado",
        "precio": 30000
    },
    "911106007": {
        "nombre": "CHALECO PELUDO",
        "precio": 1850
    },
    "911106009": {
        "nombre": "SACO LANILLA VOLADOS",
        "precio": 30000
    },
    "911106010": {
        "nombre": "BUZO DEPORTIVO",
        "precio": 9270
    },
    "911106011": {
        "nombre": "SOLERO LORE FIBRANA",
        "precio": 5900
    },
    "911106020": {
        "nombre": "BUZO ANI PELUDO",
        "precio": 29500
    },
    "911118026": {
        "nombre": "BUZO ESTANI CON CAPUCHA BASICO",
        "precio": 27900
    },
    "911106047": {
        "nombre": "VESTIDO FLOR DIGITAL",
        "precio": 29400
    },
    "911106050": {
        "nombre": "CAMISACO LEÑADOR",
        "precio": 55000
    },
    "911106052": {
        "nombre": "CAMPERA DANI",
        "precio": 35000
    },
    "911106053": {
        "nombre": "BUZO DARLON",
        "precio": 27900
    },
    "911106054": {
        "nombre": "BUZO ROMA",
        "precio": 26000
    },
    "911106055": {
        "nombre": "BUZO AMBAR",
        "precio": 26700
    },
    "911106056": {
        "nombre": "CHALECO FELIPE",
        "precio": 41500
    },
    "911106057": {
        "nombre": "CHALECO IRENE",
        "precio": 71300
    },
    "911106058": {
        "nombre": "JUMPER EMMA VIYELA",
        "precio": 51500
    },
    "911106062": {
        "nombre": "MUSCULOSA MALVÓN",
        "precio": 22600
    },
    "911106063": {
        "nombre": "VESTIVO ESPIGA",
        "precio": 42800
    },
    "911106064": {
        "nombre": "MONO MARINA",
        "precio": 38000
    },
    "911106065": {
        "nombre": "VESTIDO FLOR RAYADO",
        "precio": 47000
    },
    "911106066": {
        "nombre": "MUSCULOSA MORLEY LAVADO",
        "precio": 20100
    },
    "911107001": {
        "nombre": "CHALECO MATELASEADO",
        "precio": 6480
    },
    "912520012": {
        "nombre": "VESTIDO CORA N JERSEY SUPLE",
        "precio": 1600
    },
    "912520013": {
        "nombre": "VESTIDO ALI N JERSEY FLAME ESTAMPADA",
        "precio": 1600
    },
    "912525000": {
        "nombre": "SHORT POLLERA ESCOLAR",
        "precio": 20500
    },
    "912525001": {
        "nombre": "CALZA ESCOLAR",
        "precio": 14500
    },
    "912529000": {
        "nombre": "PANT. EMILIO DENIM",
        "precio": 550
    },
    "912529001": {
        "nombre": "PANT.EMILIA DENIM",
        "precio": 29200
    },
    "912529002": {
        "nombre": "PANT. HONORIO NIÑO",
        "precio": 6720
    },
    "912529003": {
        "nombre": "PANTALÓN ALBA NIÑA",
        "precio": 6720
    },
    "912529004": {
        "nombre": "SHORT DENIM",
        "precio": 755
    },
    "912529005": {
        "nombre": "POLLERA DENIM CON VOLADOS",
        "precio": 790
    },
    "912530000": {
        "nombre": "BERMUDA JULIAN CARGO PAPER",
        "precio": 600
    },
    "912530001": {
        "nombre": "PANTALÓN LORENZO N. PAPER",
        "precio": 8900
    },
    "912533000": {
        "nombre": "CALZA PUNTO ROMA",
        "precio": 540
    },
    "912544000": {
        "nombre": "CALZA PUNTITOS",
        "precio": 600
    },
    "912550000": {
        "nombre": "LEGGINS SOL N DENIM C/LYCRA",
        "precio": 499
    },
    "912611101": {
        "nombre": "POLLERA JAZMIN",
        "precio": 1250
    },
    "912711101": {
        "nombre": "SHORT LUCIA GABARDINA",
        "precio": 400
    },
    "912711139": {
        "nombre": "SHORT OLIVIA",
        "precio": 900
    },
    "913106007": {
        "nombre": "CHALECO AGUS MICROPOLAR ESTAMP.",
        "precio": 710
    },
    "913106009": {
        "nombre": "ROMPEVIENTO AMBER",
        "precio": 3480
    },
    "913106010": {
        "nombre": "ROMPEVIENTO APOLO",
        "precio": 30000
    },
    "913106012": {
        "nombre": "ROMPEVIENTOS CLARI",
        "precio": 3340
    },
    "913106014": {
        "nombre": "ROMPEVIENTOS SUR",
        "precio": 3480
    },
    "913106021": {
        "nombre": "CAMPERA MATELASEADA BONDEADA",
        "precio": 89700
    },
    "913106023": {
        "nombre": "ROMPEVIENTO",
        "precio": 34900
    },
    "912545000": {
        "nombre": "BERMUDA BENGALINA CON CORDON",
        "precio": 6360
    },
    "912549000": {
        "nombre": "SHORT PILI N RUSTICO LAVADO",
        "precio": 900
    },
    "913106024": {
        "nombre": "CAMPERA INDIGO MATELASEADA",
        "precio": 89700
    },
    "913107000": {
        "nombre": "CHALECO MANU FANTASIA",
        "precio": 6460
    },
    "913107001": {
        "nombre": "CAMPERA JOSE MAT.  C/CAPUCHA",
        "precio": 7200
    },
    "913107003": {
        "nombre": "CHALECO MATELASEADO COMBINADO",
        "precio": 2220
    },
    "913111152": {
        "nombre": "CHALECO NIÑO JULI USX",
        "precio": 6480
    },
    "91311152": {
        "nombre": "CHALECO NIÑO JULI USX",
        "precio": 6480
    },
    "913122010": {
        "nombre": "BUZO ALAN N RUSTICO ESTAMPADO",
        "precio": 570
    },
    "913551000": {
        "nombre": "BUZO LUCIA N RUSTICO ESTAMPADO",
        "precio": 1650
    },
    "913141000": {
        "nombre": "CHALECO AGUS MICROPOLAR",
        "precio": 1350
    },
    "913212142": {
        "nombre": "CAMPERA PATO USX",
        "precio": 40950
    },
    "912501000": {
        "nombre": "REMERA POLO N. M/C PIQUE RAY.",
        "precio": 440
    },
    "912122011": {
        "nombre": "SHORT FLAVIA N RUSTICO ESTAMPADO FLORES",
        "precio": 2100
    },
    "912122012": {
        "nombre": "SHORT JERSEY",
        "precio": 4650
    },
    "912500004": {
        "nombre": "BERMUDA HILARIO DENIM BC",
        "precio": 48500
    },
    "912500005": {
        "nombre": "SHORT RITA DENIM",
        "precio": 26500
    },
    "912506000": {
        "nombre": "PANT. IVANA GAB. FANTASIA",
        "precio": 2100
    },
    "912506001": {
        "nombre": "PANTALÓN IVANA CAMOUFLADO",
        "precio": 450
    },
    "912506002": {
        "nombre": "CALZA AMARANTA",
        "precio": 3080
    },
    "912506003": {
        "nombre": "POLLERA ANGELICA",
        "precio": 4500
    },
    "912506004": {
        "nombre": "PANTALÓN GABARDINA CON MORLEY",
        "precio": 2140
    },
    "912506005": {
        "nombre": "PANTALÓN DENIM CON MORLEY",
        "precio": 10900
    },
    "912506008": {
        "nombre": "SHORT GABARDINA",
        "precio": 1200
    },
    "912506009": {
        "nombre": "BERMUDA HILARIO GABARDINA",
        "precio": 47000
    },
    "912500006": {
        "nombre": "SHORT RITA DENIM BC",
        "precio": 26500
    },
    "912506011": {
        "nombre": "BERMUDA HILARIO  ESTAMPADA",
        "precio": 34500
    },
    "912506012": {
        "nombre": "PANTALÓN JOGGER CARGO",
        "precio": 52000
    },
    "912506013": {
        "nombre": "PANTALÓN CARGO RECTO CAMUFLADO",
        "precio": 48300
    },
    "912506014": {
        "nombre": "PANTALÓN CARGO RECTO",
        "precio": 57500
    },
    "912506018": {
        "nombre": "JEAN MALVINA GABARDINA",
        "precio": 36800
    },
    "912508000": {
        "nombre": "CALZA MARGARITA ESTAMPADA",
        "precio": 21400
    },
    "912508001": {
        "nombre": "CALZA MARGARITA MODAL C/TEXTURA",
        "precio": 400
    },
    "912508004": {
        "nombre": "CALZA CLOE",
        "precio": 16000
    },
    "912508005": {
        "nombre": "CALZA PLUSH",
        "precio": 18200
    },
    "912361101": {
        "nombre": "BERMUDA GONZALO",
        "precio": 460
    },
    "912411106": {
        "nombre": "CALZA MORENA (LANILLA)",
        "precio": 240
    },
    "912411508": {
        "nombre": "CALZA MARGARITA LISA",
        "precio": 18000
    },
    "912500000": {
        "nombre": "SHORT DENIM",
        "precio": 39100
    },
    "912500001": {
        "nombre": "BERMUDA GABARDINA CON MORLEY",
        "precio": 6360
    },
    "912500002": {
        "nombre": "BERMUDA HILARIO DENIM",
        "precio": 47000
    },
    "912106028": {
        "nombre": "BIKER",
        "precio": 14000
    },
    "911501000": {
        "nombre": "BUZO JUANA M/RANGLAN COMBINADA",
        "precio": 420
    },
    "911501001": {
        "nombre": "BUZO CAMUFLADO JUAN",
        "precio": 790
    },
    "912182102": {
        "nombre": "PANTALÓN FELIPE NIÑO CORDEROY",
        "precio": 8720
    },
    "912213014": {
        "nombre": "PANTALÓN LUCA GABARDINA",
        "precio": 43500
    },
    "912213029": {
        "nombre": "PANTALÓN LUCA JOGGER BC",
        "precio": 43500
    },
    "912122006": {
        "nombre": "SHORT CATA DENIN Y GABARDINA",
        "precio": 3900
    },
    "912122007": {
        "nombre": "SHORT LOLI JERSEY",
        "precio": 770
    },
    "912122008": {
        "nombre": "CALZA LYCRA ESTAMPADA",
        "precio": 18200
    },
    "912140010": {
        "nombre": "POLLERA JULI N JERSEY FANTASIA",
        "precio": 1500
    },
    "912140050": {
        "nombre": "POLLERA AMAPOLLA",
        "precio": 5000
    },
    "912147000": {
        "nombre": "SHORT RITA MORLEY",
        "precio": 21900
    },
    "912106011": {
        "nombre": "PANTALÓN LANILLA",
        "precio": 6210
    },
    "912106012": {
        "nombre": "JOGGING DEPORTIVO",
        "precio": 8630
    },
    "912106015": {
        "nombre": "PANTALÓN CARGO NENA",
        "precio": 2570
    },
    "912106016": {
        "nombre": "CALZA CLOE ESTAMPADA",
        "precio": 12700
    },
    "912106021": {
        "nombre": "SHORT WAFLE",
        "precio": 11660
    },
    "912122017": {
        "nombre": "BERMUDA DANIEL PANAL",
        "precio": 24200
    },
    "912122018": {
        "nombre": "PANTALÓN CIRO",
        "precio": 28800
    },
    "912122019": {
        "nombre": "PANTALÓN LUZ",
        "precio": 32200
    },
    "912122020": {
        "nombre": "PANTALÓN CARGO BENICIO",
        "precio": 37500
    },
    "912122021": {
        "nombre": "PANTALÓN CLOE FRISA",
        "precio": 34000
    },
    "912122022": {
        "nombre": "PANTALÓN CLOE RUSTICO",
        "precio": 33000
    },
    "912122023": {
        "nombre": "SHORT-FALDA JAZMIN",
        "precio": 39100
    },
    "912122024": {
        "nombre": "BERMUDA CARGO RIO",
        "precio": 37800
    },
    "912122025": {
        "nombre": "BERMUDA CIRO",
        "precio": 33500
    },
    "912122026": {
        "nombre": "PANTALÓN CARGO RIO",
        "precio": 42300
    },
    "912124000": {
        "nombre": "SHORT LOLITA",
        "precio": 460
    },
    "912124001": {
        "nombre": "PANTALÓN MAGNOLIA FANTASIA",
        "precio": 36800
    },
    "912128000": {
        "nombre": "SHORT DE BAÑO BRUNO",
        "precio": 1900
    },
    "912181102": {
        "nombre": "PANTALÓN ROCIO NIÑA CORDEROY",
        "precio": 590
    },
    "912181506": {
        "nombre": "PANTALÓN IVANA NIÑA",
        "precio": 7920
    },
    "912106007": {
        "nombre": "SHORT PLANO",
        "precio": 400
    },
    "912106008": {
        "nombre": "SHORT DEPORTIVO",
        "precio": 950
    },
    "912106009": {
        "nombre": "POLLERA CANCAN TUL",
        "precio": 900
    },
    "912106010": {
        "nombre": "PANTALÓN GABARDINA CON CINTURA",
        "precio": 8930
    },
    "912139001": {
        "nombre": "BERMUDA TEO N. RUSTICO C/ESTAMPA",
        "precio": 4900
    },
    "912139005": {
        "nombre": "SHORT AURELIANO RUSTICO",
        "precio": 440
    },
    "912139006": {
        "nombre": "SHORT HIPOLITO CARGO",
        "precio": 1200
    },
    "912139008": {
        "nombre": "SHORT RUSTICO",
        "precio": 900
    },
    "912139009": {
        "nombre": "SHORT DEPORTIVO",
        "precio": 1800
    },
    "912139010": {
        "nombre": "BERMUDA RUSTICO RAYOS",
        "precio": 4500
    },
    "912139011": {
        "nombre": "PANTALÓN RUSTICO",
        "precio": 34000
    },
    "912139012": {
        "nombre": "BERMUDA RUSTICO ESCOLAR",
        "precio": 24000
    },
    "912139013": {
        "nombre": "PANTALÓN LEONESA JOGGING",
        "precio": 34100
    },
    "912139014": {
        "nombre": "SHORT DE RUSTICO  CATA",
        "precio": 22600
    },
    "912139015": {
        "nombre": "PANTALÓN JOGGING",
        "precio": 2330
    },
    "912139016": {
        "nombre": "BERMUDA DANIEL",
        "precio": 24200
    },
    "912139017": {
        "nombre": "PANTALÓN DANIEL",
        "precio": 25500
    },
    "912139018": {
        "nombre": "PANTALÓN JOGGER",
        "precio": 7320
    },
    "912139019": {
        "nombre": "PANTALÓN MAGNOLIA DENIM",
        "precio": 36800
    },
    "912139020": {
        "nombre": "SHORT CLEO DENIM",
        "precio": 29900
    },
    "912139022": {
        "nombre": "JEAN MALVINA PAPERBAG",
        "precio": 34500
    },
    "912139023": {
        "nombre": "PANTALÓN LUCA JOGGER",
        "precio": 48500
    },
    "912139024": {
        "nombre": "SHORT RUSTICO ESTAMPADO",
        "precio": 7800
    },
    "912139025": {
        "nombre": "PANTALÓN MAGNOLIA DENIM BC",
        "precio": 36800
    },
    "912139026": {
        "nombre": "SHORT CLEO BC",
        "precio": 29900
    },
    "912139027": {
        "nombre": "PANTALÓN JOGGER LISO",
        "precio": 6000
    },
    "912139028": {
        "nombre": "JEAN MALVINA BC",
        "precio": 36800
    },
    "912139029": {
        "nombre": "PANTALÓN LUCA JOGGER BC",
        "precio": 49500
    },
    "911122211": {
        "nombre": "MUSCULOSA RAMILLETE",
        "precio": 14500
    },
    "911122215": {
        "nombre": "REMERA BRUNO",
        "precio": 24000
    },
    "911122216": {
        "nombre": "REMERA DANTE",
        "precio": 27600
    },
    "911122217": {
        "nombre": "REMERA GAEL",
        "precio": 19800
    },
    "911122218": {
        "nombre": "REMERA NOA",
        "precio": 14500
    },
    "911122219": {
        "nombre": "REMRA DANI",
        "precio": 20000
    },
    "911122220": {
        "nombre": "REMERA CRUZ",
        "precio": 27000
    },
    "911122221": {
        "nombre": "REMERA RENÉ",
        "precio": 19800
    },
    "911122222": {
        "nombre": "REMERA JADE",
        "precio": 19800
    },
    "911122223": {
        "nombre": "REMERA CRIS",
        "precio": 16400
    },
    "911122224": {
        "nombre": "REMERA ADA",
        "precio": 24500
    },
    "911122225": {
        "nombre": "REMERA MIA",
        "precio": 18400
    },
    "911122226": {
        "nombre": "JUMPER EMMA DENIM",
        "precio": 42600
    },
    "911122228": {
        "nombre": "CAMPERA EMI",
        "precio": 41400
    },
    "911122229": {
        "nombre": "BUZO MORGAN",
        "precio": 38200
    },
    "911122230": {
        "nombre": "CARDIGAN FAUSTO",
        "precio": 42800
    },
    "911122231": {
        "nombre": "BUZO CIRO",
        "precio": 31100
    },
    "911122233": {
        "nombre": "REMERA NATIVA",
        "precio": 19800
    },
    "911122234": {
        "nombre": "REMERA MARILÓ",
        "precio": 19800
    },
    "911122235": {
        "nombre": "REMERA AURORA",
        "precio": 24000
    },
    "911122236": {
        "nombre": "BUZO ESTAMPADO PAMPERO",
        "precio": 39800
    },
    "911122237": {
        "nombre": "VESTIDO LUCERO",
        "precio": 45100
    },
    "911122238": {
        "nombre": "VESTIDO MALVÓN",
        "precio": 49500
    },
    "911122239": {
        "nombre": "MONO MARINA DENIM",
        "precio": 45000
    },
    "911122240": {
        "nombre": "VESTIDO FLOR RAYADO",
        "precio": 47000
    },
    "911122241": {
        "nombre": "REMERA PAMPERO",
        "precio": 19100
    },
    "911122242": {
        "nombre": "REMERA GAEL",
        "precio": 22400
    },
    "911122243": {
        "nombre": "REMERA SAUCE",
        "precio": 17300
    },
    "911122244": {
        "nombre": "MUSCULOSA SILVESTRE",
        "precio": 23000
    },
    "911122245": {
        "nombre": "CANGURO TALAR",
        "precio": 47500
    },
    "911122246": {
        "nombre": "REMERA DANTE",
        "precio": 19400
    },
    "911122247": {
        "nombre": "REMERA ARENAL",
        "precio": 23500
    },
    "911138004": {
        "nombre": "REMERA POLO FER PIQUE",
        "precio": 35500
    },
    "912139030": {
        "nombre": "PANTALÓN JOGGING CON PUÑO",
        "precio": 35900
    },
    "911122036": {
        "nombre": "REMERA RAYADA LEO",
        "precio": 700
    },
    "911122197": {
        "nombre": "SUDADERA DANIEL",
        "precio": 17000
    },
    "911122201": {
        "nombre": "REMERA RUTA 40",
        "precio": 16100
    },
    "911122202": {
        "nombre": "REMERA PINCELADAS",
        "precio": 19100
    },
    "911122203": {
        "nombre": "REMERA PAMPERO ORIGINAL",
        "precio": 19800
    },
    "911122204": {
        "nombre": "REMERA KAI",
        "precio": 16400
    },
    "911122205": {
        "nombre": "REMERA JANO",
        "precio": 12200
    },
    "911122206": {
        "nombre": "MUSCULOSA LUCIO",
        "precio": 13200
    },
    "911122207": {
        "nombre": "BLUSA MICAELA",
        "precio": 25300
    },
    "911122208": {
        "nombre": "REMERA FRUTILLAS",
        "precio": 15900
    },
    "911122209": {
        "nombre": "REMERA RAMILLETE",
        "precio": 18400
    },
    "911122210": {
        "nombre": "REMERA CORAZONES",
        "precio": 17100
    },
    "911139000": {
        "nombre": "BUZO DEGRADE",
        "precio": 570
    },
    "911139001": {
        "nombre": "CANGURO FLORINDA",
        "precio": 660
    },
    "911139002": {
        "nombre": "CANGURO HUMBERTO RUSTICO",
        "precio": 860
    },
    "911139003": {
        "nombre": "BUZO SELFIE",
        "precio": 5500
    },
    "911139004": {
        "nombre": "BUZO RUSTICO",
        "precio": 2100
    },
    "911139005": {
        "nombre": "BUZO RUSTICO",
        "precio": 34500
    },
    "911139006": {
        "nombre": "CANGURO RUSTICO",
        "precio": 43000
    },
    "911139007": {
        "nombre": "CANGURO CLOTILDE RUSTICO",
        "precio": 42400
    },
    "911139008": {
        "nombre": "VESTIDO REMERON RUSTICO",
        "precio": 4900
    },
    "911139009": {
        "nombre": "BUZO CON VOLADOS",
        "precio": 5520
    },
    "911139010": {
        "nombre": "BUZO ESTAMPADO",
        "precio": 2100
    },
    "911139011": {
        "nombre": "CAMPERA CANGURO",
        "precio": 1380
    },
    "911139012": {
        "nombre": "BERMUDA DANIEL ESTAMPADA",
        "precio": 5590
    },
    "911139013": {
        "nombre": "CANGURO EDU RUSTICO LISO",
        "precio": 42400
    },
    "911139014": {
        "nombre": "CANGURO JOACO CON CIERRE Y CAPUCHA",
        "precio": 15700
    },
    "911139015": {
        "nombre": "BUZO ESTANI CAMUFLADO",
        "precio": 8900
    },
    "911139017": {
        "nombre": "BUZO FLOR",
        "precio": 8210
    },
    "911139018": {
        "nombre": "BUZO BATIK RUSTICO",
        "precio": 7320
    },
    "911139019": {
        "nombre": "BUZO BASICO",
        "precio": 5760
    },
    "911139020": {
        "nombre": "BUZO ESTAMPADO RUSTICO",
        "precio": 12200
    },
    "911139022": {
        "nombre": "BUZO COARAZON",
        "precio": 35000
    },
    "911139023": {
        "nombre": "BUZO RAYADO",
        "precio": 33000
    },
    "911139024": {
        "nombre": "BUZO BASICO CON CAPUCHA",
        "precio": 30600
    },
    "911139029": {
        "nombre": "BUZO CORAZONES",
        "precio": 35000
    },
    "911139030": {
        "nombre": "BUZO HOLGADO",
        "precio": 29500
    },
    "911139031": {
        "nombre": "BUZO ANTONIO",
        "precio": 36400
    },
    "911139032": {
        "nombre": "BUZO RUTA 40",
        "precio": 33800
    },
    "911140011": {
        "nombre": "REMERA MAGDA M/C ESTAMPADA",
        "precio": 220
    },
    "911140012": {
        "nombre": "REMERA MAGDA M/L ESTAMPADA",
        "precio": 290
    },
    "911140017": {
        "nombre": "REMERA MAGDA M/L JERSEY",
        "precio": 20500
    },
    "911140023": {
        "nombre": "REMERA LUIS N. M/C ESTAMPADA",
        "precio": 270
    },
    "911140024": {
        "nombre": "MUSCULOSA SOFIA N. ESTAMP. ARBOL",
        "precio": 190
    },
    "911140025": {
        "nombre": "MUSCULOSA OCTAVIO N. ESTAMPA TABLA",
        "precio": 2500
    },
    "911140029": {
        "nombre": "REMERA SIMO M/L ESTAMP.",
        "precio": 270
    },
    "911140030": {
        "nombre": "REMERA RAMIRO M/C CAMOUF.",
        "precio": 325
    },
    "911140032": {
        "nombre": "REMERA CEIBO M/L",
        "precio": 330
    },
    "911140034": {
        "nombre": "CAMPERA MALVINA BOMBER",
        "precio": 1000
    },
    "911140035": {
        "nombre": "REMERA  TORINO",
        "precio": 320
    },
    "911140036": {
        "nombre": "REMERA ABECEDARIO",
        "precio": 340
    },
    "911140037": {
        "nombre": "REMERA  CIENCIA",
        "precio": 320
    },
    "911140038": {
        "nombre": "REMERA VICENTE",
        "precio": 350
    },
    "911140039": {
        "nombre": "CHOMBA PATRICIO M/L",
        "precio": 33000
    },
    "911140040": {
        "nombre": "REMERA ISA 3 BOTONES",
        "precio": 2500
    },
    "911140042": {
        "nombre": "MUSCULOSA VIOLETA",
        "precio": 3100
    },
    "911140043": {
        "nombre": "REMERA JACINTO",
        "precio": 580
    },
    "911140044": {
        "nombre": "REMERA LORETO",
        "precio": 1250
    },
    "911140045": {
        "nombre": "REMERA BELTRAN",
        "precio": 430
    },
    "911140046": {
        "nombre": "REMERA ALEJO",
        "precio": 1130
    },
    "911140047": {
        "nombre": "MUSCULOSA BARTOLOME",
        "precio": 300
    },
    "911140049": {
        "nombre": "CHOMBA ANIBAL",
        "precio": 39000
    },
    "911140050": {
        "nombre": "REMERA PASTELES",
        "precio": 365
    },
    "911140051": {
        "nombre": "REMERA SUENIOS",
        "precio": 550
    },
    "911140052": {
        "nombre": "REMERA AMIGOS",
        "precio": 340
    },
    "911140053": {
        "nombre": "REMERA AEROSOLES",
        "precio": 1700
    },
    "911140055": {
        "nombre": "REMERA SKATERS",
        "precio": 340
    },
    "911140060": {
        "nombre": "REMERA BASICA CON BORDADO",
        "precio": 580
    },
    "911140061": {
        "nombre": "REMERA RAYADA UNICORNIO",
        "precio": 3990
    },
    "911140062": {
        "nombre": "REMERA FRUTAS",
        "precio": 1700
    },
    "911140063": {
        "nombre": "REMERA HELADO",
        "precio": 1700
    },
    "911140064": {
        "nombre": "REMERA ANANA HOLI",
        "precio": 1700
    },
    "911140065": {
        "nombre": "MUSCULOSA HELADOS",
        "precio": 860
    },
    "911140066": {
        "nombre": "VESTIDO PLAYERO",
        "precio": 5500
    },
    "911140067": {
        "nombre": "REMERA BASICA CON BOLSILLO",
        "precio": 3990
    },
    "911140068": {
        "nombre": "REMERA GUARDAVIDAS",
        "precio": 870
    },
    "911140069": {
        "nombre": "REMERA HOLIDAY",
        "precio": 3390
    },
    "911122043": {
        "nombre": "REMERA LOVE",
        "precio": 4990
    },
    "911122045": {
        "nombre": "REMERA CASCO SKATE MANGA COMBINADA",
        "precio": 870
    },
    "911122046": {
        "nombre": "REMERA CANCHA BASQUET MANGA RANLGAN",
        "precio": 1600
    },
    "911122047": {
        "nombre": "REMERA ARO BASQUET MANGA CORTA",
        "precio": 1600
    },
    "911122048": {
        "nombre": "REMERA SKATES",
        "precio": 1600
    },
    "911122050": {
        "nombre": "REMERA SOS",
        "precio": 1600
    },
    "911122051": {
        "nombre": "REMERA ACUARELA",
        "precio": 1250
    },
    "911122052": {
        "nombre": "REMERA BOLSILLO",
        "precio": 1700
    },
    "911122053": {
        "nombre": "REMERA LIMONADA",
        "precio": 1700
    },
    "911122054": {
        "nombre": "MUSCULOSA FLOR CHINA",
        "precio": 3100
    },
    "911122055": {
        "nombre": "REMERA ATARDECER",
        "precio": 3390
    },
    "911122056": {
        "nombre": "MUSCULOSA CORTA MORLEY",
        "precio": 1550
    },
    "911122057": {
        "nombre": "REMERA AMOR",
        "precio": 1700
    },
    "911122058": {
        "nombre": "MUSCULOSA PERICA",
        "precio": 12500
    },
    "911122059": {
        "nombre": "BUZO CORAZÓN",
        "precio": 6500
    },
    "911122060": {
        "nombre": "BUZO PARAISO",
        "precio": 6500
    },
    "911122061": {
        "nombre": "VESTIDO VOLADOS",
        "precio": 4500
    },
    "911122062": {
        "nombre": "VESTIDO ESTRELLA",
        "precio": 5500
    },
    "911122063": {
        "nombre": "VESTIDO RUSTICO",
        "precio": 5590
    },
    "911122064": {
        "nombre": "ENTERITO STELLA",
        "precio": 5500
    },
    "911122065": {
        "nombre": "VESTIDO DENIM",
        "precio": 1530
    },
    "911122066": {
        "nombre": "VESTIDO BRODERIE",
        "precio": 62100
    },
    "911122067": {
        "nombre": "VESIDO VOILE BORDADO",
        "precio": 10350
    },
    "911122068": {
        "nombre": "REMERA TIBURON",
        "precio": 1250
    },
    "911122069": {
        "nombre": "REMERA MI MUNDO",
        "precio": 1250
    },
    "911122070": {
        "nombre": "REMERA GORRAS",
        "precio": 1250
    },
    "911122071": {
        "nombre": "REMERA TABLA SURF",
        "precio": 1330
    },
    "911122072": {
        "nombre": "REMERA ANANA",
        "precio": 1700
    },
    "911122073": {
        "nombre": "REMERA SKATER",
        "precio": 1250
    },
    "911140070": {
        "nombre": "REMERA ROCK STAR",
        "precio": 1900
    },
    "911140071": {
        "nombre": "REMERA RAYADA",
        "precio": 720
    },
    "911140072": {
        "nombre": "REMERA SURFING",
        "precio": 720
    },
    "911140073": {
        "nombre": "REMERA CAMIONETA",
        "precio": 950
    },
    "911122038": {
        "nombre": "REMERA FLORES",
        "precio": 4990
    },
    "911122039": {
        "nombre": "REMERA ESCUCHA TU CORAZON",
        "precio": 4990
    },
    "911122040": {
        "nombre": "REMERA CORAZONES",
        "precio": 915
    },
    "911122041": {
        "nombre": "REMERA LLAMA",
        "precio": 940
    },
    "911122042": {
        "nombre": "REMERA ATRAPASUEÑOS",
        "precio": 4990
    },
    "911122074": {
        "nombre": "REMERA RAYADA",
        "precio": 1250
    },
    "911122075": {
        "nombre": "MUSCULOSA PLAYA",
        "precio": 5500
    },
    "911122076": {
        "nombre": "REMERA CON BOLSILLO",
        "precio": 1900
    },
    "911122077": {
        "nombre": "BUZO SKATE",
        "precio": 8900
    },
    "911122078": {
        "nombre": "BUZO CANGURO",
        "precio": 1990
    },
    "911122079": {
        "nombre": "PIJAMA NIÑOS CORTO",
        "precio": 1550
    },
    "911122080": {
        "nombre": "PIJAMA NIÑOS LARGO",
        "precio": 1650
    },
    "911122081": {
        "nombre": "REMERA SUEÑO VERANO",
        "precio": 6700
    },
    "911140020": {
        "nombre": "REMERA VALENTINA N. M/C JERSEY FANT.",
        "precio": 200
    },
    "911140021": {
        "nombre": "REMERA MARTIN N. M/C ESTAMPA",
        "precio": 3390
    },
    "911122082": {
        "nombre": "REMERA UNIVERSO",
        "precio": 3390
    },
    "911122083": {
        "nombre": "REMERA VIBRA A TU RITMO",
        "precio": 4900
    },
    "911122084": {
        "nombre": "REMERA ARCO IRIS",
        "precio": 3490
    },
    "911122085": {
        "nombre": "REMERA CORAZON",
        "precio": 3390
    },
    "911122086": {
        "nombre": "REMERA ENCAJE DELFI",
        "precio": 6700
    },
    "911122089": {
        "nombre": "BUZO ESTRELLA",
        "precio": 6500
    },
    "911122090": {
        "nombre": "BUZO CORTO ESTAMPADO",
        "precio": 7980
    },
    "911122091": {
        "nombre": "REMERA VACACIONES",
        "precio": 3390
    },
    "911122093": {
        "nombre": "REMERA JUEGO",
        "precio": 2100
    },
    "911122094": {
        "nombre": "REMERA SKATE",
        "precio": 3390
    },
    "911122095": {
        "nombre": "REMERA ROCK",
        "precio": 3900
    },
    "911122096": {
        "nombre": "REMERA ESTAMPADA",
        "precio": 14500
    },
    "911122097": {
        "nombre": "MUSCULOSA SURF",
        "precio": 5500
    },
    "911122173": {
        "nombre": "BUZO RAYADO",
        "precio": 35000
    },
    "911122087": {
        "nombre": "MUSCULOSA LENTEJUELAS",
        "precio": 4700
    },
    "911122088": {
        "nombre": "MUSCULOSA VOLADO ENCAJE",
        "precio": 4900
    },
    "911122178": {
        "nombre": "REMERA MARIPOSAS",
        "precio": 16500
    },
    "911122179": {
        "nombre": "REMERA UNICORNIO MULTICOLOR",
        "precio": 15200
    },
    "911122180": {
        "nombre": "BUZO CON CAPUCHA CORAZONES",
        "precio": 25500
    },
    "911122190": {
        "nombre": "REMERA SIERRA",
        "precio": 17800
    },
    "911122192": {
        "nombre": "BUZO MATI CON CAPUCHA",
        "precio": 27900
    },
    "911544000": {
        "nombre": "BUZO AMIGOS",
        "precio": 880
    },
    "911544001": {
        "nombre": "BUZO SKATER",
        "precio": 5990
    },
    "911545000": {
        "nombre": "VESTIDO MOÑO",
        "precio": 5900
    },
    "911545001": {
        "nombre": "VESTIDO FLOR",
        "precio": 6170
    },
    "911549000": {
        "nombre": "REMERA MAGDA M/C ESTAMPADA",
        "precio": 270
    },
    "911611141": {
        "nombre": "CAMPERA MICROPOLAR FERNANDO",
        "precio": 1250
    },
    "911611514": {
        "nombre": "CANGURO CAMILA",
        "precio": 1990
    },
    "911612514": {
        "nombre": "CANGURO CAMILO",
        "precio": 490
    },
    "912101003": {
        "nombre": "PANTALÓN LORENZO CAMOUFLADO",
        "precio": 13990
    },
    "912101004": {
        "nombre": "PANTALÓN CARGO RECTO",
        "precio": 66000
    },
    "912101005": {
        "nombre": "SHORT NARCISO",
        "precio": 630
    },
    "912101010": {
        "nombre": "BERMUDA GONZALO N. GAB ESTAMPADA",
        "precio": 800
    },
    "912101011": {
        "nombre": "SHORT LUCIA N GABARDINA FANTASIA",
        "precio": 450
    },
    "911513000": {
        "nombre": "VESTIDO LAURA N. JERSEY FANTASIA",
        "precio": 330
    },
    "911514004": {
        "nombre": "SWEATER BRISA",
        "precio": 32200
    },
    "911520010": {
        "nombre": "REMERON CLARI N C/ESTAMPA",
        "precio": 3990
    },
    "911520011": {
        "nombre": "MUSCULOSA JESI N DEPORTIVA.CON BOLSILLOS",
        "precio": 3590
    },
    "911124014": {
        "nombre": "VESTIDO FLOR - POPLIN",
        "precio": 42800
    },
    "911506004": {
        "nombre": "VESTIDO MAGNOLIA",
        "precio": 1900
    },
    "911508000": {
        "nombre": "VESTIDO ALEGRIA",
        "precio": 5720
    },
    "911508001": {
        "nombre": "VESTIDO CORAZONES",
        "precio": 1900
    },
    "911508002": {
        "nombre": "REMERA BASICA LISA X2 ( PACK)",
        "precio": 5000
    },
    "911508003": {
        "nombre": "VESTIDO MARIPOSAS",
        "precio": 1600
    },
    "911508004": {
        "nombre": "VESTIDO GATITOS",
        "precio": 620
    },
    "911508006": {
        "nombre": "VESTIDO RAYAS",
        "precio": 1600
    },
    "911508007": {
        "nombre": "VESTIDO CISNE",
        "precio": 1900
    },
    "912101014": {
        "nombre": "PANTALÓN LUCA JOGGER GAB",
        "precio": 48500
    },
    "912106003": {
        "nombre": "CALZA MARGARITA LANILLA FANTASIA",
        "precio": 290
    },
    "912106051": {
        "nombre": "PANTALÓN DARLON",
        "precio": 31100
    },
    "912106052": {
        "nombre": "PANTALÓN ROMA",
        "precio": 26300
    },
    "912106053": {
        "nombre": "PANTALÓN AMBAR",
        "precio": 26500
    },
    "912106054": {
        "nombre": "PANTALÓN FRIDA RAYADO",
        "precio": 28300
    },
    "912106055": {
        "nombre": "SHORT MICA",
        "precio": 20700
    },
    "912106056": {
        "nombre": "SHORT MALVA",
        "precio": 32000
    },
    "912106057": {
        "nombre": "BERMUDA FARO",
        "precio": 32000
    },
    "912106058": {
        "nombre": "PANTALÓN FARO",
        "precio": 27600
    },
    "912118001": {
        "nombre": "PANTALÓN FER FRISA",
        "precio": 35000
    },
    "912118002": {
        "nombre": "PANTALÓN FER FRISA ESTAMPADO",
        "precio": 2490
    },
    "912118003": {
        "nombre": "JOGGING BABUCHA",
        "precio": 1190
    },
    "912118004": {
        "nombre": "CALZA LOLA",
        "precio": 17000
    },
    "912118005": {
        "nombre": "BUZO CON VOLADOS AMIGOS",
        "precio": 870
    },
    "912118006": {
        "nombre": "JOGGING PILAR",
        "precio": 32500
    },
    "912118007": {
        "nombre": "CALZA TERMICA ESTAMPADA",
        "precio": 4900
    },
    "912118008": {
        "nombre": "JOGGING FELIX",
        "precio": 32500
    },
    "912118009": {
        "nombre": "PANTALÓN ARCOIRIS",
        "precio": 2490
    },
    "912122000": {
        "nombre": "PANTALÓN JOAQUIN A CUADROS",
        "precio": 9200
    },
    "912122001": {
        "nombre": "PANTALÓN JOAQUINA A CUADROS",
        "precio": 5990
    },
    "912122002": {
        "nombre": "SHORT DE MORLEY CON VOLADOS",
        "precio": 860
    },
    "912122003": {
        "nombre": "PANTALÓN LARGO DE MORLEY - FRIDA",
        "precio": 32200
    },
    "911141003": {
        "nombre": "BUZO MICROPOLAR ESTAMPADO",
        "precio": 1990
    },
    "911141004": {
        "nombre": "BUZO MICROPOLAR ESTAMPADO",
        "precio": 950
    },
    "911141005": {
        "nombre": "BUZO MICROPOLAR LISO",
        "precio": 29500
    },
    "911141006": {
        "nombre": "BUZO MICROPOLAR COMBINADO",
        "precio": 1050
    },
    "911141007": {
        "nombre": "BUZO MICROPOLAR FANTASIA",
        "precio": 28800
    },
    "911141008": {
        "nombre": "BUZO MICROPOLAR COMBINADO",
        "precio": 1890
    },
    "911141009": {
        "nombre": "CAMPERITA MICROPOLAR CON PIEL",
        "precio": 6900
    },
    "911141010": {
        "nombre": "BUZO MICROPOLAR COMBINADO",
        "precio": 5990
    },
    "411106108": {
        "nombre": "CAMISA ACTIVIDAD",
        "precio": 106000
    },
    "411106109": {
        "nombre": "CAMISA TRABAJO",
        "precio": 78000
    },
    "411106110": {
        "nombre": "CAMPERA PACHECO",
        "precio": 63600
    },
    "411106004": {
        "nombre": "REMERA BIENESTAR RAYADA",
        "precio": 22800
    },
    "411106005": {
        "nombre": "CHALECO CRUZ CORDERITO",
        "precio": 67200
    },
    "411106006": {
        "nombre": "CHALECO CABILDO",
        "precio": 78000
    },
    "411106007": {
        "nombre": "ROMPEVIENTO ORTIZ",
        "precio": 76000
    },
    "411122069": {
        "nombre": "REMERA HOMBRE ESTAMPA RAFTING",
        "precio": 3400
    },
    "411122070": {
        "nombre": "REMERA HOMBRE ESTAMPA TREKING",
        "precio": 8990
    },
    "411122071": {
        "nombre": "REMERA HOMBRE ESTAMPA RUTA DEL VINO",
        "precio": 8990
    },
    "411122072": {
        "nombre": "REMERA HOMBRE ESTAMPA VIÑEDO",
        "precio": 8990
    },
    "411108009": {
        "nombre": "CHALECO INCA",
        "precio": 61200
    },
    "411108010": {
        "nombre": "CAMPERA INCA POLAR",
        "precio": 71100
    },
    "411122076": {
        "nombre": "REMERA M/C HOMBRE ESTAMPA ANDES",
        "precio": 8990
    },
    "411122077": {
        "nombre": "REMERA M/C HOMBRE ESTAMPA ALTA MAR",
        "precio": 8990
    },
    "411122078": {
        "nombre": "REMERA M/C HOMBRE ESTAMPA MATE",
        "precio": 8990
    },
    "411122079": {
        "nombre": "REMERA M/C HOMBRE ESTAMPA R40",
        "precio": 8990
    },
    "411122080": {
        "nombre": "REMERA M/C HOMBRE LOGO CARDENAL",
        "precio": 8990
    },
    "411122081": {
        "nombre": "REMERA M/L HOMBRE LOGO CARDENAL COMBINADO",
        "precio": 4880
    },
    "41112202": {
        "nombre": "REMERA BIENESTAR RAYADA LAVADA",
        "precio": 22300
    },
    "411122145": {
        "nombre": "REMERA BIENESTAR ALGODÓN",
        "precio": 29900
    },
    "411122150": {
        "nombre": "REMERA SELLO",
        "precio": 6360
    },
    "411122151": {
        "nombre": "REMERA PROVINCIAS",
        "precio": 6360
    },
    "411122152": {
        "nombre": "REMERA PLANETA",
        "precio": 10900
    },
    "411122153": {
        "nombre": "REMERA PLAYA",
        "precio": 10900
    },
    "411122154": {
        "nombre": "REMERA BICI",
        "precio": 6360
    },
    "411122156": {
        "nombre": "REMERA ESTAMPA REFUGIO",
        "precio": 11900
    },
    "411122158": {
        "nombre": "REMERA ESTAMPA TEXTURA",
        "precio": 8990
    },
    "411122159": {
        "nombre": "REMERA VENTURA CON PUÑO",
        "precio": 25700
    },
    "411122188": {
        "nombre": "REMERA CHAPA",
        "precio": 32300
    },
    "411122189": {
        "nombre": "REMERA GUITARRA",
        "precio": 23300
    },
    "411122190": {
        "nombre": "REMERA SENTIDO",
        "precio": 28300
    },
    "411122232": {
        "nombre": "POLO HORIZONTE",
        "precio": 66000
    },
    "411122233": {
        "nombre": "POLO ALBA",
        "precio": 72000
    },
    "411122234": {
        "nombre": "REMERA MAREA",
        "precio": 42000
    },
    "411122235": {
        "nombre": "REMERA SERENIDAD",
        "precio": 42000
    },
    "411122236": {
        "nombre": "REMERA RINGER",
        "precio": 49500
    },
    "411122237": {
        "nombre": "POLO RAÍCES",
        "precio": 65000
    },
    "411168102": {
        "nombre": "REMERA BIENESTAR",
        "precio": 29900
    },
    "421134136": {
        "nombre": "ZAPATO INDEPENDENCIA",
        "precio": 156000
    },
    "421134137": {
        "nombre": "BOTINETA CHIMBAS",
        "precio": 147200
    },
    "421134138": {
        "nombre": "ZAPATILLA BERCEO COMBINADA",
        "precio": 134100
    },
    "421134140": {
        "nombre": "MOCASIN ROMERO",
        "precio": 140500
    },
    "421134141": {
        "nombre": "ZAPATILLA MATHEU",
        "precio": 164200
    },
    "421134153": {
        "nombre": "MOCASIN CARDENAL",
        "precio": 109500
    },
    "421134170": {
        "nombre": "MOCASIN RIVADAVIA",
        "precio": 110900
    },
    "421134163": {
        "nombre": "MOCASIN BRIDGE",
        "precio": 123500
    },
    "421134164": {
        "nombre": "ZAPATILLA REALICO",
        "precio": 135700
    },
    "421134172": {
        "nombre": "BOTA RUCANELO",
        "precio": 223800
    },
    "921134000": {
        "nombre": "MOCASIN ESCOLAR",
        "precio": 93000
    },
    "921134001": {
        "nombre": "NAUTICO ESCOLAR",
        "precio": 92000
    },
    "921134002": {
        "nombre": "GUILLERMINA ESCOLAR",
        "precio": 88500
    },
    "421134145": {
        "nombre": "Mocasin Jacinto clasico",
        "precio": 114500
    },
    "421134146": {
        "nombre": "Zapatilla Geranio",
        "precio": 105100
    },
    "421134147": {
        "nombre": "Nautico Crisanto",
        "precio": 109500
    },
    "421134148": {
        "nombre": "SANDALIA FRANCISCANA",
        "precio": 101900
    },
    "421134150": {
        "nombre": "Zapatilla Pacheco",
        "precio": 134100
    },
    "821134015": {
        "nombre": "MOCASIN SALINAS",
        "precio": 125500
    },
    "821134016": {
        "nombre": "ZAPATILLA PAMPA",
        "precio": 130400
    },
    "821134017": {
        "nombre": "NAUTICO CERRO",
        "precio": 98700
    },
    "821134110": {
        "nombre": "ZUECO ROSAS",
        "precio": 100000
    },
    "821134111": {
        "nombre": "Balerina azucena",
        "precio": 92700
    },
    "821134112": {
        "nombre": "Zapatilla Pensamiento",
        "precio": 90200
    },
    "821134113": {
        "nombre": "SANDALIA LIRIO",
        "precio": 61700
    },
    "821134114": {
        "nombre": "ZAPATILLA AZALEA",
        "precio": 21000
    },
    "821134115": {
        "nombre": "Sandalia Dalia",
        "precio": 62100
    },
    "821134116": {
        "nombre": "OJOTA PLAYA",
        "precio": 89900
    },
    "821134117": {
        "nombre": "sandalia La maruja",
        "precio": 91100
    },
    "821134118": {
        "nombre": "MOCASIN SALINAS GAMUZON",
        "precio": 85000
    },
    "821134119": {
        "nombre": "ZAPATILLA PARQUE",
        "precio": 124500
    },
    "821134120": {
        "nombre": "MOCASIN IRLANDA",
        "precio": 98000
    },
    "821134121": {
        "nombre": "BOTINETA ACONQUIJA",
        "precio": 123000
    },
    "821134122": {
        "nombre": "BORCEGO ACOSTA",
        "precio": 146900
    },
    "821134123": {
        "nombre": "BOTA CAMINITO",
        "precio": 153700
    },
    "821134124": {
        "nombre": "BOTA ALAMEDA",
        "precio": 241700
    },
    "821134125": {
        "nombre": "MOCASIN AGRELO",
        "precio": 93800
    },
    "821134167": {
        "nombre": "ZUECO PAYSANDU",
        "precio": 88600
    },
    "821134168": {
        "nombre": "MOCASIN HEREDIA",
        "precio": 93900
    },
    "821134169": {
        "nombre": "ZAPATILLA ELISA",
        "precio": 129900
    },
    "821134170": {
        "nombre": "ZUECO DEL ESTE",
        "precio": 91400
    },
    "821134171": {
        "nombre": "SANDALIA NECOCHEA",
        "precio": 70400
    },
    "821134172": {
        "nombre": "MOCASIN ALAMEDA",
        "precio": 108100
    },
    "821134180": {
        "nombre": "SANDALIA MEDANOS",
        "precio": 63800
    },
    "821134181": {
        "nombre": "SANDALIA COPETONAS",
        "precio": 97500
    },
    "821134184": {
        "nombre": "NAUTICO PERDICES",
        "precio": 109100
    },
    "821134185": {
        "nombre": "BALERINA ATARDECER",
        "precio": 94100
    },
    "821134186": {
        "nombre": "BOTA ERNESTINA",
        "precio": 143300
    },
    "824134113": {
        "nombre": "BOTA MARIA",
        "precio": 180600
    },
    "824134114": {
        "nombre": "BOTA CASTORES",
        "precio": 143900
    },
    "821134104": {
        "nombre": "BOTINETA PLAZA",
        "precio": 115900
    },
    "821134105": {
        "nombre": "BOTIENTA TORTUGAS",
        "precio": 106100
    },
    "821134108": {
        "nombre": "MOCASIN MANZANARES",
        "precio": 88800
    },
    "821154000": {
        "nombre": "MOCASIN RUTA",
        "precio": 122400
    },
    "821154001": {
        "nombre": "BOTA JUNIN",
        "precio": 130200
    },
    "824134200": {
        "nombre": "MOCASIN RUTA CUERO",
        "precio": 138000
    },
    "421134183": {
        "nombre": "ZAPATILLA NARANJO",
        "precio": 162000
    },
    "821134198": {
        "nombre": "ZAPATILLA ABRAPAMPA",
        "precio": 122000
    },
    "821134199": {
        "nombre": "MOCASIN TRIGAL CUERO",
        "precio": 142500
    },
    "421134184": {
        "nombre": "MOCASIN SAUCE H.",
        "precio": 97500
    },
    "821134201": {
        "nombre": "MOCASIN SAUCE M.",
        "precio": 88500
    },
    "421134188": {
        "nombre": "MOCASIN IRUYA",
        "precio": 165000
    },
    "421134189": {
        "nombre": "ZAPATILLA TAPALQUE",
        "precio": 198500
    },
    "821134207": {
        "nombre": "SANDALIA OSTENDE",
        "precio": 100500
    },
    "821134208": {
        "nombre": "SANDALIA VALERIA",
        "precio": 81000
    },
    "821134209": {
        "nombre": "ZUECO VIEDMA",
        "precio": 128000
    },
    "821134210": {
        "nombre": "SANDALIA GESELL",
        "precio": 95000
    },
    "821134211": {
        "nombre": "NAUTICO PEHUENCO",
        "precio": 148500
    },
    "821134212": {
        "nombre": "MOCASIN GAIMAN",
        "precio": 143000
    },
    "U21134004": {
        "nombre": "SANDALIA CARILO",
        "precio": 117500
    },
    "821134194": {
        "nombre": "ZAPATILLA ARENAL",
        "precio": 137000
    },
    "821134195": {
        "nombre": "SANDALIA SALVIA",
        "precio": 79500
    },
    "821134196": {
        "nombre": "SANDALIA CEIBO",
        "precio": 69000
    },
    "821154002": {
        "nombre": "NAUTICO TRIGAL",
        "precio": 122500
    },
    "U21134002": {
        "nombre": "SANDALIA IBICUY",
        "precio": 105500
    },
    "421154002": {
        "nombre": "MOCASIN CACHI",
        "precio": 167000
    },
    "U21134000": {
        "nombre": "NAUTICO TANDIL",
        "precio": 107700
    },
    "U21134001": {
        "nombre": "PANCHA CORRENTOSO",
        "precio": 123900
    },
    "813106080": {
        "nombre": "PARKA MAQUINCHAO",
        "precio": 173000
    },
    "813106065": {
        "nombre": "CAMPERA VALLE",
        "precio": 155000
    },
    "813106066": {
        "nombre": "CHALECO VERA",
        "precio": 145000
    },
    "413106037": {
        "nombre": "PARKA CASTOR",
        "precio": 173000
    },
    "413106028": {
        "nombre": "CAMPERA RIBERA",
        "precio": 155000
    },
    "413106029": {
        "nombre": "CHALECO ROJAS",
        "precio": 145000
    },
    "U13106003": {
        "nombre": "ROMPEVIENTO DELTA",
        "precio": 120000
    },
    "U13106002": {
        "nombre": "ROMPEVIENTO EL TALAR",
        "precio": 115000
    },
    "U13106004": {
        "nombre": "IMPERMEABLE BLEST",
        "precio": 120000
    },
    "424653156": {
        "nombre": "PANCHA LONA HICKORY RAYADO",
        "precio": 530
    },
    "821134000": {
        "nombre": "ZAPATILLA SUR M. GAMUZON",
        "precio": 99990
    },
    "824119001": {
        "nombre": "SANDALIA LA BOCA",
        "precio": 15900
    },
    "824119002": {
        "nombre": "SANDALIA QUEBRACHO",
        "precio": 15900
    },
    "824119006": {
        "nombre": "FRANCISCANA MARTINEZ",
        "precio": 21290
    },
    "824119904": {
        "nombre": "ALPARGATA ENTERA OLIVOS CUERO Y YUTE",
        "precio": 13500
    },
    "824119906": {
        "nombre": "FRANCISCANA MARTINEZ CUERO",
        "precio": 21290
    },
    "824134015": {
        "nombre": "MOCASION FLORIDA",
        "precio": 17900
    },
    "824134016": {
        "nombre": "SANDALIA ALTA ALVEAR",
        "precio": 22900
    },
    "824134021": {
        "nombre": "MARTINEZ MUJER",
        "precio": 11900
    },
    "424134010": {
        "nombre": "ZAPATILLA CUERO CHURRUCA",
        "precio": 12900
    },
    "811122118": {
        "nombre": "VESTIDO ROS<RIO",
        "precio": 11900
    },
    "811122119": {
        "nombre": "MONO CAROLINA",
        "precio": 30000
    },
    "811122120": {
        "nombre": "TOP VALERIA",
        "precio": 6990
    },
    "911122104": {
        "nombre": "REMERA EQUIPO CHICAS",
        "precio": 6700
    },
    "911122105": {
        "nombre": "REMERA PALMERAS",
        "precio": 6700
    },
    "911122106": {
        "nombre": "REMERA ARCO IRIS",
        "precio": 4180
    },
    "911122107": {
        "nombre": "REMERA FLORES BORDADA",
        "precio": 3920
    },
    "911122108": {
        "nombre": "REMERA AMOR APLICADA",
        "precio": 15000
    },
    "911122109": {
        "nombre": "REMERA FLORES LINEAS",
        "precio": 14500
    },
    "911122110": {
        "nombre": "VESTIDO JERSEY BATIK",
        "precio": 5670
    },
    "911122111": {
        "nombre": "REMERA BASICA LISA",
        "precio": 22500
    },
    "911122112": {
        "nombre": "REMERA ESTAMPADO",
        "precio": 6700
    },
    "911122113": {
        "nombre": "REMERA AURICULARES",
        "precio": 5900
    },
    "911122114": {
        "nombre": "REMERA SKATE",
        "precio": 13500
    },
    "911122115": {
        "nombre": "REMERA PLAYA",
        "precio": 3690
    },
    "911122116": {
        "nombre": "REMERA PLAYA TEÑIDA",
        "precio": 5900
    },
    "911122117": {
        "nombre": "REMERA CANCHA FUTBOL",
        "precio": 14500
    },
    "911122118": {
        "nombre": "REMERA BICI",
        "precio": 5900
    },
    "911122119": {
        "nombre": "REMERA JOYSTICK",
        "precio": 3920
    },
    "911122120": {
        "nombre": "REMERA RECALCULANDO",
        "precio": 19500
    },
    "911122121": {
        "nombre": "REMERA ESTAMPADO",
        "precio": 13500
    },
    "911122122": {
        "nombre": "REMERA BASICA LISA",
        "precio": 13600
    },
    "911122123": {
        "nombre": "VESTIDO ISA SIN MANGAS",
        "precio": 42800
    },
    "911122124": {
        "nombre": "REMERA AMOR",
        "precio": 5520
    },
    "911122125": {
        "nombre": "REMERA GUITARRA",
        "precio": 5520
    },
    "911122126": {
        "nombre": "REMERA FLORES",
        "precio": 5520
    },
    "911122127": {
        "nombre": "REMERA TIGRE",
        "precio": 5720
    },
    "911122128": {
        "nombre": "REMERA CORAZON",
        "precio": 5940
    },
    "911122129": {
        "nombre": "REMERA PATIN",
        "precio": 5940
    },
    "911122130": {
        "nombre": "BUZO ESTAMPADO",
        "precio": 8860
    },
    "911122131": {
        "nombre": "BUZO PAMPERO",
        "precio": 29500
    },
    "911122132": {
        "nombre": "REMERA SKATE ELECTRICO",
        "precio": 5870
    },
    "911122133": {
        "nombre": "REMERA MONTAÑA",
        "precio": 5870
    },
    "911122134": {
        "nombre": "REMERA MANOS",
        "precio": 5870
    },
    "911122135": {
        "nombre": "REMERA JOYSTICK",
        "precio": 6210
    },
    "911122136": {
        "nombre": "REMERA FUTBOL",
        "precio": 6330
    },
    "911122137": {
        "nombre": "REMERA SKATE CIUDAD",
        "precio": 5870
    },
    "911122138": {
        "nombre": "BUZO BASICO",
        "precio": 9960
    },
    "911122139": {
        "nombre": "MUSCULOSA ANTEOJOS",
        "precio": 12500
    },
    "911122140": {
        "nombre": "REMERA BASICA LISA M/L NENE",
        "precio": 10900
    },
    "911122141": {
        "nombre": "REMERA BASICA LISA M/L NENA",
        "precio": 16500
    },
    "911122142": {
        "nombre": "REMERA RAYO",
        "precio": 13500
    },
    "911122143": {
        "nombre": "REMERA CORAZON FLAMENCO",
        "precio": 13500
    },
    "911122144": {
        "nombre": "REMERA FLAMENCO",
        "precio": 6900
    },
    "911122145": {
        "nombre": "REMERA ATARDECER",
        "precio": 13500
    },
    "911122146": {
        "nombre": "REMERA CEREZAS",
        "precio": 14300
    },
    "911122147": {
        "nombre": "REMERA FRUTAS",
        "precio": 13500
    },
    "911122148": {
        "nombre": "MUSCULOSA RAYADA",
        "precio": 13400
    },
    "911122149": {
        "nombre": "BUZO BASICO WAFLE",
        "precio": 9200
    },
    "911122150": {
        "nombre": "VESTIDO SOLERO",
        "precio": 23900
    },
    "911122151": {
        "nombre": "VESTIDO ISA CON MANGAS",
        "precio": 42800
    },
    "911122152": {
        "nombre": "REMERA ROCK",
        "precio": 14500
    },
    "911122153": {
        "nombre": "REMERA JEEP",
        "precio": 8990
    },
    "911122154": {
        "nombre": "REMERA SKATER",
        "precio": 19500
    },
    "911122155": {
        "nombre": "REMERA PALMERA",
        "precio": 7150
    },
    "911122156": {
        "nombre": "REMERA PELOTAS",
        "precio": 20000
    },
    "911118007": {
        "nombre": "BUZO ELSA CORAZON",
        "precio": 570
    },
    "911118008": {
        "nombre": "BUZO ELSA OTOÑAL",
        "precio": 570
    },
    "911118009": {
        "nombre": "JOGGING CANGURO",
        "precio": 8210
    },
    "911141011": {
        "nombre": "CAMPERITA MICROPOLAR CON PIEL",
        "precio": 3110
    },
    "911141012": {
        "nombre": "BUZO MILI MICROPOLAR ESTAMPADO",
        "precio": 6250
    },
    "911141013": {
        "nombre": "CAMPERA PEPO MICROPOLAR CON PIEL",
        "precio": 12880
    },
    "911147000": {
        "nombre": "REMERA SANDIA",
        "precio": 15200
    },
    "911147001": {
        "nombre": "MUSCULOSA BASICA MORLEY",
        "precio": 11800
    },
    "911148049": {
        "nombre": "VESTIDO VOLADO",
        "precio": 970
    },
    "911166001": {
        "nombre": "VESTIDO MARIA N FIBRANA FANTASIA",
        "precio": 1600
    },
    "911166002": {
        "nombre": "VESTIDO VERO",
        "precio": 510
    },
    "911166003": {
        "nombre": "MUSCULOSA BÁSICA",
        "precio": 15000
    },
    "911166004": {
        "nombre": "REMERA MORA",
        "precio": 18400
    },
    "911168001": {
        "nombre": "VESTIDO CELESTE N. JERSEY",
        "precio": 450
    },
    "911168002": {
        "nombre": "REMERA MARIPOSA M/L",
        "precio": 320
    },
    "911168003": {
        "nombre": "REMERA MELISA",
        "precio": 360
    },
    "911168004": {
        "nombre": "REMERA LILA",
        "precio": 340
    },
    "911168005": {
        "nombre": "MUSCULOSA FRUTAL",
        "precio": 1550
    },
    "911168007": {
        "nombre": "REMERA RUBEN",
        "precio": 1900
    },
    "911168008": {
        "nombre": "REMERA MUNDO",
        "precio": 550
    },
    "911168009": {
        "nombre": "REMARA MUSICA",
        "precio": 1600
    },
    "911168010": {
        "nombre": "REMERA UNICORNIO",
        "precio": 700
    },
    "911168012": {
        "nombre": "REMERA CORAZON FLORES",
        "precio": 700
    },
    "911168013": {
        "nombre": "REMERA CORAZON RAYAS",
        "precio": 450
    },
    "911168014": {
        "nombre": "REMERA CORAZON HOJAS",
        "precio": 860
    },
    "911168015": {
        "nombre": "REMERA  MANGA LARGA CON VOLADO",
        "precio": 495
    },
    "911168016": {
        "nombre": "MUSCULOSA BASICA FLAME",
        "precio": 6700
    },
    "911169000": {
        "nombre": "REMERA FLOR",
        "precio": 15200
    },
    "911169001": {
        "nombre": "REMERA KIRA",
        "precio": 14300
    },
    "911169002": {
        "nombre": "REMERA VELERO",
        "precio": 16100
    },
    "911140101": {
        "nombre": "REMERA RODRIGOM/C BOL. ESTAMPADO",
        "precio": 230
    },
    "911140102": {
        "nombre": "REMERA LUIS N M/C FANTASIA",
        "precio": 290
    },
    "911140103": {
        "nombre": "MUSCULOSA CIRIO NIÑO ESTAMPADA",
        "precio": 2500
    },
    "911140105": {
        "nombre": "REMERA MOLI N FANTASIA C/ESTAMPA",
        "precio": 1550
    },
    "911140106": {
        "nombre": "MUSUCLOSA ALONDRA C/ESTAMPA",
        "precio": 3100
    },
    "911140110": {
        "nombre": "REMERA ARCO IRIS",
        "precio": 700
    },
    "911140111": {
        "nombre": "MUSCULOSA BASICA CON BOLSILLO",
        "precio": 3100
    },
    "911140112": {
        "nombre": "VESTIDO MANCHAS",
        "precio": 580
    },
    "911140114": {
        "nombre": "REMERA MONO",
        "precio": 1250
    },
    "911169003": {
        "nombre": "REMERA IGOR",
        "precio": 16100
    },
    "911170000": {
        "nombre": "PILOTIN UNISEX",
        "precio": 300
    },
    "911222140": {
        "nombre": "REMERA PAMPERO INST. NENA",
        "precio": 19000
    },
    "911223140": {
        "nombre": "REMERA LUIS M/C JERSEY.P",
        "precio": 14500
    },
    "911140115": {
        "nombre": "REMERA MUSICA",
        "precio": 800
    },
    "911140116": {
        "nombre": "REMERA 7",
        "precio": 1050
    },
    "911140117": {
        "nombre": "REMERA HOJAS",
        "precio": 1050
    },
    "911140118": {
        "nombre": "REMERA CAMUFLADA",
        "precio": 3390
    },
    "911140119": {
        "nombre": "REMERA DJ",
        "precio": 3390
    },
    "911140120": {
        "nombre": "MUSCULOSA PLAYA",
        "precio": 5500
    },
    "911140121": {
        "nombre": "MUSCULOSA HOJAS RAYAS",
        "precio": 5500
    },
    "911140130": {
        "nombre": "REMERA GUITARRA",
        "precio": 1590
    },
    "911140131": {
        "nombre": "REMERA LOGO ARCO IRIS",
        "precio": 4990
    },
    "911140137": {
        "nombre": "REMERA CIUDAD",
        "precio": 1390
    },
    "911140138": {
        "nombre": "REMERA HUELLA",
        "precio": 1410
    },
    "911140139": {
        "nombre": "REMERA AUTOS",
        "precio": 1490
    },
    "911140140": {
        "nombre": "REMERA COMBINADA CON BOLSILLO",
        "precio": 1370
    },
    "911140141": {
        "nombre": "REMERA MEDIO AMBIENTE",
        "precio": 1490
    },
    "911140142": {
        "nombre": "REMERA MANGA RANGLA SNOWBOARD",
        "precio": 1570
    },
    "911140143": {
        "nombre": "REMERA ROCK",
        "precio": 1390
    },
    "911140144": {
        "nombre": "VESTIDO MARIA VOLADOS ESTAMPADO",
        "precio": 4800
    },
    "911140145": {
        "nombre": "VESTIDO ISA MANGA CORTA",
        "precio": 18300
    },
    "911140146": {
        "nombre": "VESTIDO PAULA BLANCO",
        "precio": 5990
    },
    "911140147": {
        "nombre": "REMERA CORAZON",
        "precio": 5500
    },
    "911140132": {
        "nombre": "REMERA BATIK",
        "precio": 5500
    },
    "911140133": {
        "nombre": "REMERA GATITOS",
        "precio": 1390
    },
    "911140134": {
        "nombre": "REMERA PINGUINO",
        "precio": 4990
    },
    "911140148": {
        "nombre": "REMERA CAMARA DE FOTOS",
        "precio": 5500
    },
    "911140149": {
        "nombre": "REMERA FLOR VERTICAL",
        "precio": 5500
    },
    "911140150": {
        "nombre": "REMERA MARIPOSA",
        "precio": 5500
    },
    "911140151": {
        "nombre": "REMERA ZORRITO",
        "precio": 4990
    },
    "911140135": {
        "nombre": "REMERA MI ESPACIO",
        "precio": 1500
    },
    "911140136": {
        "nombre": "REMERA ASTRONAUTA",
        "precio": 1490
    },
    "911140152": {
        "nombre": "REMERA SONRIE",
        "precio": 5500
    },
    "911140153": {
        "nombre": "REMERA MONTAÑA",
        "precio": 2640
    },
    "911140154": {
        "nombre": "REMERA FUTBOL",
        "precio": 2640
    },
    "911140155": {
        "nombre": "REMERA MOTO",
        "precio": 2640
    },
    "911140156": {
        "nombre": "REMERA PATINETAS",
        "precio": 2640
    },
    "911140159": {
        "nombre": "VESTIDO PAULA ESTAMPADO",
        "precio": 6170
    },
    "911141000": {
        "nombre": "BUZO MICROPOLAR CAMUFLADO",
        "precio": 480
    },
    "911141001": {
        "nombre": "CHALECO MICROPOLAR",
        "precio": 30500
    },
    "U13106001": {
        "nombre": "ROMPEVIENTO CRUZ",
        "precio": 63500
    },
    "913106025": {
        "nombre": "CAMPERA CON CAPUCHA DESMONTABLE",
        "precio": 73000
    },
    "913106026": {
        "nombre": "CHALECO ANDES CON CAPUCHA DESMONTABLE",
        "precio": 63500
    },
    "911106067": {
        "nombre": "CAMPERA GUIDO",
        "precio": 37000
    },
    "911106068": {
        "nombre": "CAMPERA CIRO",
        "precio": 41500
    },
    "911106069": {
        "nombre": "BUZO DEPORTIVO",
        "precio": 40500
    },
    "911106070": {
        "nombre": "CAPITA DE LLUVIA",
        "precio": 46500
    },
    "911106071": {
        "nombre": "REMERA DEPORTIVA",
        "precio": 19500
    },
    "911106072": {
        "nombre": "JUMPER GINA",
        "precio": 42500
    },
    "911106073": {
        "nombre": "BUZO FRISA CON CAPUCHA",
        "precio": 39000
    },
    "911122311": {
        "nombre": "REMERA ALINA",
        "precio": 31200
    },
    "911122312": {
        "nombre": "REMERA POSTAL",
        "precio": 24000
    },
    "911122313": {
        "nombre": "REMERA MC RAYADA",
        "precio": 22000
    },
    "911122314": {
        "nombre": "BUZO TOMAS",
        "precio": 43500
    },
    "911122315": {
        "nombre": "BUZO JOACO",
        "precio": 38000
    },
    "911122316": {
        "nombre": "REMERA REFUGIO",
        "precio": 23500
    },
    "912106059": {
        "nombre": "PANTALON DEPORTIVO",
        "precio": 39500
    },
    "912122028": {
        "nombre": "PANTALON CARGO RIO",
        "precio": 40500
    },
    "912139032": {
        "nombre": "PANTALON TERE",
        "precio": 43000
    },
    "911193001": {
        "nombre": "CANGURO UNISEX",
        "precio": 49500
    },
    "911139033": {
        "nombre": "BUZO DEPORTIVO LIVIANO",
        "precio": 38000
    },
    "911139034": {
        "nombre": "BUZO RUSTICO CON CAPUCHA",
        "precio": 37500
    },
    "912139034": {
        "nombre": "PANTALON DEPORTIVO LIVIANO",
        "precio": 37500
    },
    "912139035": {
        "nombre": "SHORT DEPORTIVO",
        "precio": 22000
    },
    "911122317": {
        "nombre": "SWEATER",
        "precio": 27500
    },
    "911122318": {
        "nombre": "REMERA MAPA ANIMALES",
        "precio": 30000
    },
    "911122319": {
        "nombre": "REMERA AVENTURA",
        "precio": 26500
    },
    "911122320": {
        "nombre": "REMERA FUTBOL",
        "precio": 3000
    },
    "911122321": {
        "nombre": "REMERA BUENOS AIRES",
        "precio": 26000
    },
    "911122322": {
        "nombre": "REMERA RAYADA",
        "precio": 27500
    },
    "911122323": {
        "nombre": "REMERA MAPA FLORES",
        "precio": 33000
    },
    "911122324": {
        "nombre": "REMERA TERERE",
        "precio": 27500
    },
    "911122325": {
        "nombre": "REMERA MARIPOSAS",
        "precio": 26000
    },
    "911122326": {
        "nombre": "REMERA ELENA",
        "precio": 21000
    },
    "911122327": {
        "nombre": "MUSCULOSA FLAME",
        "precio": 19500
    },
    "911122328": {
        "nombre": "MUSCULOSA DESAGUJADA",
        "precio": 19500
    },
    "911122329": {
        "nombre": "BLUSA FRIDA",
        "precio": 26000
    },
    "911122330": {
        "nombre": "VESTIDO ESTRELLA",
        "precio": 36000
    },
    "911122331": {
        "nombre": "VESTIDO FRIDA",
        "precio": 38000
    },
    "911193000": {
        "nombre": "BUZO OVER",
        "precio": 45500
    },
    "912104001": {
        "nombre": "SHORT FALDA JAZMIN",
        "precio": 38000
    },
    "912122029": {
        "nombre": "PANTALON FRIDA",
        "precio": 32000
    },
    "912122030": {
        "nombre": "PANTALON JOGGIN UNISEX",
        "precio": 39000
    },
    "912122031": {
        "nombre": "SHORT FRIDA",
        "precio": 29500
    },
    "912122032": {
        "nombre": "BERMUDA GABARDINA COLEGIAL",
        "precio": 38000
    },
    "911106074": {
        "nombre": "BUZO TEO",
        "precio": 32000
    },
    "911118028": {
        "nombre": "CAMPERA NOA",
        "precio": 42500
    },
    "912118011": {
        "nombre": "JOGGING NOA",
        "precio": 36000
    },
    "841122002": {
        "nombre": "DELANTAL FOLK GABARDINA",
        "precio": 55000
    },
    "845122003": {
        "nombre": "DELANTAL MUJER",
        "precio": 26500
    },
    "845122004": {
        "nombre": "DELANTAL TU SALVIA",
        "precio": 35700
    },
    "U00122000": {
        "nombre": "SET COCINA SALVIA MANOPLA/AGARRADERA",
        "precio": 17900
    },
    "811122200": {
        "nombre": "DELANTAL FOLK MUJER TU",
        "precio": 6160
    },
    "U45122142": {
        "nombre": "YERBERA TEXTIL | LÍNEA ARGENTINA",
        "precio": 34500
    },
    "U82122001": {
        "nombre": "BOLSO MATERO | LÍNEA ARGENTINA",
        "precio": 71500
    },
    "U41122006": {
        "nombre": "DELANTAL UTILITARIO",
        "precio": 71500
    },
    "U41122007": {
        "nombre": "FALDÓN UTILITARIO",
        "precio": 46000
    },
    "U41122005": {
        "nombre": "DELANTAL USO INTENSIVO | LÍNEA ARGENTINA",
        "precio": 83000
    },
    "U45122143": {
        "nombre": "SET DE REPASADORES | LÍNEA ARGENTINA",
        "precio": 22000
    },
    "U45106019": {
        "nombre": "Mantel Antimanchas 2.50*1.80",
        "precio": 80500
    },
    "U45122140": {
        "nombre": "DELANTAL USO INTENSIVO",
        "precio": 64500
    },
    "U45122141": {
        "nombre": "REPASADORES DUO GUARDA X2",
        "precio": 25500
    },
    "U45173167": {
        "nombre": "SERVILLETERO NAVIDEÑO X4",
        "precio": 25500
    },
    "U45501000": {
        "nombre": "MANTEL CAMPO",
        "precio": 40300
    },
    "U45501001": {
        "nombre": "MANTEL CUADROS 2.50 * 1.60",
        "precio": 62000
    },
    "U45501003": {
        "nombre": "SERVILLETA CUADROS x2",
        "precio": 26500
    },
    "U45501004": {
        "nombre": "SET REPASADORES CUADROS 0.45*0.45",
        "precio": 27500
    },
    "U82116003": {
        "nombre": "BOLSO MATERO",
        "precio": 51500
    },
    "U41122000": {
        "nombre": "BANDANA CHEF",
        "precio": 24000
    },
    "U45122000": {
        "nombre": "MANTEL TUSOR LIVIANO 2.5*1.5",
        "precio": 20470
    },
    "U45122002": {
        "nombre": "DELANTAL BASICO UNISEX TU",
        "precio": 40300
    },
    "U45122003": {
        "nombre": "SERVILLETAS TUSOR 0.45*0.45",
        "precio": 25500
    },
    "U45122004": {
        "nombre": "CAMINO DE GASA 1.50*0.50",
        "precio": 5980
    },
    "U45122005": {
        "nombre": "CAMINO DE GASA 2.50*0.50",
        "precio": 19600
    },
    "U45122006": {
        "nombre": "SET REPASADORES 0.45*0.45",
        "precio": 7130
    },
    "U45122007": {
        "nombre": "SET REPASADORES 0.45*0.55",
        "precio": 7130
    },
    "U45122009": {
        "nombre": "MANTEL VOLADOS 2.50 X 1.50 M",
        "precio": 25300
    },
    "U45122010": {
        "nombre": "MANTEL VOLADO 3.10*1.80",
        "precio": 85700
    },
    "U45122011": {
        "nombre": "PIE DE CAMA 2*0.6",
        "precio": 14260
    },
    "U45122012": {
        "nombre": "SET TAPA TEXTILES",
        "precio": 6670
    },
    "U45122013": {
        "nombre": "SERVILLETA GASA 0.45*0.45",
        "precio": 26900
    },
    "U45122014": {
        "nombre": "YERBERA",
        "precio": 19500
    },
    "U45122015": {
        "nombre": "SET SERVILLETERO X6 ESTRELLA",
        "precio": 19600
    },
    "U45122023": {
        "nombre": "BOLSO PICNIC",
        "precio": 71300
    },
    "U45122024": {
        "nombre": "SET DE REPASADORES HOJAS",
        "precio": 41400
    },
    "U45122025": {
        "nombre": "SET DE REPASADORES TOMATE 0.60 0.40 t",
        "precio": 18400
    },
    "U45122028": {
        "nombre": "MANTEL TUSOR LIVIANO 1.80*1.80",
        "precio": 45800
    },
    "U45122029": {
        "nombre": "MANTEL ESTAMPADO SALVIA 2.50*1.45",
        "precio": 85100
    },
    "U45122030": {
        "nombre": "CAMINO DE MESA ESTAMPA SALVIA 2.50*0.50",
        "precio": 31100
    },
    "U45122031": {
        "nombre": "SET DE REPASADORES SALVIA",
        "precio": 20700
    },
    "U45122032": {
        "nombre": "SET TAPAS TEXTILES SALVIA",
        "precio": 15700
    },
    "U45122033": {
        "nombre": "INDIVIDUAL REVERSIBLE PECES/BOTANICO",
        "precio": 66700
    },
    "U45134000": {
        "nombre": "REPASADOR NIDO ABEJA CUERO",
        "precio": 18000
    },
    "U45134001": {
        "nombre": "INDIVIDUAL CUERO",
        "precio": 14260
    },
    "U45173145": {
        "nombre": "SET SERVILLETERO ESPIRAL",
        "precio": 18500
    },
    "U45171000": {
        "nombre": "PANERA ARPILLERA",
        "precio": 2650
    },
    "U45172000": {
        "nombre": "CAMINO DE MESA ARPILLERA",
        "precio": 24400
    },
    "U45106002": {
        "nombre": "MANTEL ANTIMANCHAS 2.50 x 1.45 cm",
        "precio": 66000
    },
    "U45134004": {
        "nombre": "DELANTAL FOLK TIRAS CUERO",
        "precio": 79500
    },
    "U11122000": {
        "nombre": "DELANTAL FOLK CON TIRAS DE CUERO",
        "precio": 11270
    },
    "U11122001": {
        "nombre": "DELANTAL NIñA- MUJER",
        "precio": 18980
    },
    "U41104000": {
        "nombre": "FALDÓN DENIM",
        "precio": 38000
    },
    "U45122144": {
        "nombre": "SET DE REPASADORES RAYAS",
        "precio": 33500
    },
    "U45122145": {
        "nombre": "YERBERA RAYAS",
        "precio": 27500
    },
    "U45122146": {
        "nombre": "BOLSO MATERO RAYAS",
        "precio": 62000
    },
    "811122292": {
        "nombre": "CAMISA TANDIL",
        "precio": 61500
    },
    "U00158003": {
        "nombre": "CARPA 3 PERSONAS CP2002",
        "precio": 245300
    },
    "U00158005": {
        "nombre": "CARPA 4 PERSONAS CP2004",
        "precio": 349300
    },
    "U00161002": {
        "nombre": "MESA PLEGABLE 70X70  MP560",
        "precio": 213200
    },
    "U00173004": {
        "nombre": "LINTERNA LED ALTA POTENCIA USB LP8061",
        "precio": 109300
    },
    "U00173006": {
        "nombre": "LINTERNA FAROL LED ALTA POTENCIA USB LP3089",
        "precio": 46800
    },
    "U00173008": {
        "nombre": "LINTERNA FAROIL BUSCA HUELLA USB LP512",
        "precio": 119000
    },
    "U00173009": {
        "nombre": "HEADLAMP LED ALTA POTENCIA USB C/SENSOR",
        "precio": 34000
    },
    "911140157": {
        "nombre": "REMERA ROCK STAR",
        "precio": 2640
    },
    "911140158": {
        "nombre": "REMERA MANGA RANGLAN COMBINADA",
        "precio": 16400
    },
    "U00173017": {
        "nombre": "VASO TERMICO AMERICANO INT. CEREAMICO 380cc",
        "precio": 35800
    },
    "U00173018": {
        "nombre": "VASO TERMICO CLYDE INT. CERAMICO 480cc",
        "precio": 44200
    },
    "U00173019": {
        "nombre": "COOLER PERSONAL 23Lts",
        "precio": 44500
    },
    "U00173022": {
        "nombre": "BINOCULARES 30X50 BPOR10",
        "precio": 141100
    },
    "U00173023": {
        "nombre": "BINOCULARES BPOR-10X50",
        "precio": 128200
    },
    "U00173024": {
        "nombre": "MONOCULAR MPMON 16X52",
        "precio": 39200
    },
    "U00173025": {
        "nombre": "BINOCULAR 10X25 BP-TR2",
        "precio": 44200
    },
    "U00173026": {
        "nombre": "VASO TERMICO ACERO INOX. BORDA500ml",
        "precio": 24300
    },
    "U00173027": {
        "nombre": "CORTAPLUMA DESMONTABLE PCOVERS02",
        "precio": 20600
    },
    "U00173028": {
        "nombre": "CORTAPLUMA MULTIUSO PTOOLS",
        "precio": 19300
    },
    "U00173029": {
        "nombre": "CORTAPLUMA PINZA  MULTIUSOS",
        "precio": 36900
    },
    "U00173111": {
        "nombre": "SILLON DIRECTOR PLEGABLE MP066",
        "precio": 150100
    },
    "U00173112": {
        "nombre": "SILLON PLEGABLE MP75055",
        "precio": 140200
    },
    "U00173200": {
        "nombre": "PALAS SPF5815BK",
        "precio": 40300
    },
    "U00163001": {
        "nombre": "CARTELES DE CHAPA | GRUPO 1",
        "precio": 9500
    },
    "U00163002": {
        "nombre": "CARTELES DE CHAPA | GRUPO 2",
        "precio": 15000
    },
    "U00163003": {
        "nombre": "CARTELES DE CHAPA | GRUPO 3",
        "precio": 18000
    },
    "U00163004": {
        "nombre": "CARTELES DE CHAPA GRUPO IV 70x50 RESPALDO DE LA HISTORIA",
        "precio": 70000
    },
    "U00163005": {
        "nombre": "CARTELES DE CHAPA GRUPO V 40x50 RESPALDO DE LA HISTORIA",
        "precio": 53500
    },
    "U00163006": {
        "nombre": "CARTELES DE CHAPA | GRUPO 6",
        "precio": 48500
    },
    "U00163007": {
        "nombre": "CARTELES CHAPA GRUPO XII",
        "precio": 47000
    },
    "U00163008": {
        "nombre": "CARTELES CHAPA GRUPO VIII",
        "precio": 33500
    },
    "U00163009": {
        "nombre": "CARTEL DE CHAPA GRUPO IX",
        "precio": 83500
    },
    "U00163010": {
        "nombre": "CARTELES DE CHAPA GRUPO X",
        "precio": 70000
    },
    "U00163012": {
        "nombre": "ALMANAQUE PAMPERO",
        "precio": 43500
    },
    "U00163013": {
        "nombre": "STICKERS",
        "precio": 110000
    },
    "U00163014": {
        "nombre": "CARTEL FORMA PAMPERO",
        "precio": 60500
    },
    "U00163015": {
        "nombre": "CARTEL FORMA BANDERIN",
        "precio": 60500
    },
    "U00173002": {
        "nombre": "FOGONERO",
        "precio": 0
    },
    "U45173132": {
        "nombre": "BOMBILLA CINCELADA",
        "precio": 11500
    },
    "911118013": {
        "nombre": "BOMBER ARCO IRIS UNISEX",
        "precio": 1990
    },
    "911118014": {
        "nombre": "BUZO VALEN",
        "precio": 2100
    },
    "911118015": {
        "nombre": "BUZO CON CAPUCHA CANGURO",
        "precio": 8210
    },
    "911118016": {
        "nombre": "CANGURO FELIX",
        "precio": 38200
    },
    "911118017": {
        "nombre": "BUZO IDEAS",
        "precio": 2100
    },
    "911118018": {
        "nombre": "BUZO YOGA",
        "precio": 2100
    },
    "911118019": {
        "nombre": "BUZO OSO BASICO",
        "precio": 1220
    },
    "911118020": {
        "nombre": "BUZO PUA CON CAPUCHA",
        "precio": 1600
    },
    "911118021": {
        "nombre": "BUZO CON CAPUCHA",
        "precio": 3220
    },
    "911118022": {
        "nombre": "BUZO BASICO FLORES",
        "precio": 2580
    },
    "911118023": {
        "nombre": "BUZO  PAZ CON BORDADOR",
        "precio": 2360
    },
    "911118024": {
        "nombre": "BUZO CON CAPUCHA COMBINADO",
        "precio": 2760
    },
    "911118025": {
        "nombre": "BUZO BASICO FAUSTINA",
        "precio": 22000
    },
    "911118027": {
        "nombre": "BUZO MARIAN RAYADO",
        "precio": 4230
    },
    "911122008": {
        "nombre": "REMERA MICAELA INTERLOCK  ESTAMP.",
        "precio": 350
    },
    "911122009": {
        "nombre": "VESTIDO VICTORIA FIBRANA FANT.",
        "precio": 5720
    },
    "911122010": {
        "nombre": "REMERA ROSALIA",
        "precio": 350
    },
    "911122012": {
        "nombre": "MUSCULOSA ANUDADA IRIS",
        "precio": 300
    },
    "911122013": {
        "nombre": "REMERA ANGELICA",
        "precio": 350
    },
    "911122016": {
        "nombre": "MONO ALHELI",
        "precio": 600
    },
    "911122017": {
        "nombre": "REMERA OLIVER",
        "precio": 430
    },
    "911122018": {
        "nombre": "MUSCULOSA AMADEO",
        "precio": 310
    },
    "911122019": {
        "nombre": "REMERA LISA ML",
        "precio": 310
    },
    "911122020": {
        "nombre": "MUSCULOSA HOLA",
        "precio": 580
    },
    "911106032": {
        "nombre": "SWEATER POLERA LARGO",
        "precio": 6440
    },
    "911106033": {
        "nombre": "CHALECO MICROPOLAR CUADROS",
        "precio": 9200
    },
    "911106034": {
        "nombre": "CAMPERA LEÑADORA",
        "precio": 11460
    },
    "911106035": {
        "nombre": "CHALECO MICROPOLAR A CUADROS",
        "precio": 9200
    },
    "911106036": {
        "nombre": "BUZO PELUDO",
        "precio": 8510
    },
    "911106037": {
        "nombre": "POLERA BASICA",
        "precio": 20500
    },
    "911122157": {
        "nombre": "REMERA PARAISO",
        "precio": 19300
    },
    "911122158": {
        "nombre": "REMERA BOLSILLO",
        "precio": 13500
    },
    "911122159": {
        "nombre": "REMERA FANTASIA",
        "precio": 14500
    },
    "911122160": {
        "nombre": "MUSCULOSA CASCO",
        "precio": 8300
    },
    "911122161": {
        "nombre": "REMERA UNICORNIO LENTEJUELAS",
        "precio": 13500
    },
    "911118002": {
        "nombre": "BUZO FER FRISA",
        "precio": 35000
    },
    "911118004": {
        "nombre": "CANGURO FER  FRISA",
        "precio": 44500
    },
    "411122015": {
        "nombre": "CAMISA SOLER H. RAYAS M/C C/BOLS",
        "precio": 72500
    },
    "411122016": {
        "nombre": "CAMISA SOLER POPLIN M/C C/CINTA HILERA",
        "precio": 72500
    },
    "411124012": {
        "nombre": "CAMISA SAN LUIS H. POPLIN M/L C/BOLS. RAYADA",
        "precio": 80500
    },
    "411124013": {
        "nombre": "CAMISA SOLER PREMIUM CUADROS",
        "precio": 1050
    },
    "411124020": {
        "nombre": "CAMISA SAN LUIS CUELLO SEMI ABIERTO",
        "precio": 80500
    },
    "641122005": {
        "nombre": "BOINA ALGODÓN POMPÓN 30CM",
        "precio": 53000
    },
    "U44122005": {
        "nombre": "BOINA VASCA ALGODÓN BORDADO INDUSTRIAL",
        "precio": 58000
    },
    "645504001": {
        "nombre": "RUANA LISA CON FLECOS",
        "precio": 89500
    },
    "912106027": {
        "nombre": "PANTALÓN PRIMERA PIEL",
        "precio": 31000
    },
    "911106031": {
        "nombre": "REMERA PRIMERA PIEL",
        "precio": 30000
    },
    "811168010": {
        "nombre": "VESTIDO PAULA ESCOT. REDONDO",
        "precio": 9840
    },
    "811168011": {
        "nombre": "REMERA ATARDECER",
        "precio": 18500
    },
    "811147019": {
        "nombre": "MUSCULOSA ABRIL",
        "precio": 14000
    },
    "811140050": {
        "nombre": "REMERA RAMO",
        "precio": 28500
    },
    "U00173101": {
        "nombre": "BANQUITO PLEGABLE MPS6010",
        "precio": 29600
    },
    "U45173001": {
        "nombre": "CUCHILLO BRANGUS COMBINADO 20",
        "precio": 50500
    },
    "U45173002": {
        "nombre": "CUCHILLO BRANGUS COMBINADO 26",
        "precio": 81500
    },
    "U45173123": {
        "nombre": "PLATO MADERA",
        "precio": 2940
    },
    "U45173124": {
        "nombre": "JUEGO DE MESA",
        "precio": 56500
    },
    "U45173125": {
        "nombre": "BOMBILLA CHICA",
        "precio": 8000
    },
    "U45173126": {
        "nombre": "BOMBILLA GRANDE",
        "precio": 10500
    },
    "U45173162": {
        "nombre": "MATE CHALTEN",
        "precio": 18500
    },
    "U45134008": {
        "nombre": "MATE CATEDRAL",
        "precio": 37000
    },
    "U45173163": {
        "nombre": "JUEGO DE TRINCHAR",
        "precio": 138000
    },
    "U45173003": {
        "nombre": "CUCHILLO CIERVO COMBINADO 14 CM",
        "precio": 48500
    },
    "U45173004": {
        "nombre": "CUCHILLO CIERVO COMBINADO 20 CM",
        "precio": 69000
    },
    "U45173005": {
        "nombre": "CUCHILLO CIERVO COMBINADO 26 CM",
        "precio": 16330
    },
    "U45173006": {
        "nombre": "JUEGO PARRILLERO 18 CM",
        "precio": 89500
    },
    "U45173007": {
        "nombre": "PALA Y ATIZADOR",
        "precio": 25000
    },
    "U45173009": {
        "nombre": "PLATO MADERA REDONDO",
        "precio": 12500
    },
    "U45173010": {
        "nombre": "CUCHILLO BRANGUS COMBINADO 14 CM",
        "precio": 35500
    },
    "U45173011": {
        "nombre": "MATE LANIN",
        "precio": 10500
    },
    "U45173012": {
        "nombre": "MATE ARACAR",
        "precio": 12500
    },
    "U45173013": {
        "nombre": "MATE COPAHUE",
        "precio": 6600
    },
    "U45134002": {
        "nombre": "MATE DOMUYO",
        "precio": 23000
    },
    "U45134003": {
        "nombre": "MATE ACONCAGUA",
        "precio": 46000
    },
    "U45119000": {
        "nombre": "MATERA TILCARA",
        "precio": 25500
    },
    "U45119001": {
        "nombre": "SET YERBERO/AZUCARERO",
        "precio": 14000
    },
    "U45119002": {
        "nombre": "PORTAMATE PARA AUTO",
        "precio": 9000
    },
    "U45173168": {
        "nombre": "MATE TUPUNGATO",
        "precio": 27500
    },
    "U71173000": {
        "nombre": "PLATO DE MADERA RECTANGULAR",
        "precio": 15000
    },
    "U71173001": {
        "nombre": "TABLA DE MADERA",
        "precio": 37000
    },
    "U45173175": {
        "nombre": "INICIADOR DE FUEGO COPAHUE",
        "precio": 109000
    },
    "U06173191": {
        "nombre": "KIT FLOR DE AGUAPÉ",
        "precio": 28500
    },
    "U06173158": {
        "nombre": "AROMATIZANTE TILO Y VERBENA 30ML",
        "precio": 7500
    },
    "U06173163": {
        "nombre": "AROMATIZANTE MADERA DE QUEBRACHO 500ML",
        "precio": 19500
    },
    "U06173164": {
        "nombre": "AROMATIZANTE MADERA DE QUEBRACHO 250ML",
        "precio": 14500
    },
    "U06173165": {
        "nombre": "AROMATIZANTE MADERA DE QUEBRACHO 100ML",
        "precio": 11500
    },
    "U06173168": {
        "nombre": "DIFUSOR DE VARILLA MADERA DE QUEBRACHO 200ML",
        "precio": 29000
    },
    "U06173169": {
        "nombre": "DIFUSOR DE VARILLAS MADERA DE QUEBRACHO 100ML",
        "precio": 26000
    },
    "U06173171": {
        "nombre": "ESENCIA MADERA DE QUEBRACHO",
        "precio": 18000
    },
    "U06173172": {
        "nombre": "DIFUSOR PARA AUTOMOVIL MADERA DE QUEBRACHO",
        "precio": 14500
    },
    "U06173174": {
        "nombre": "AROMATIZANTE MADERA DE QUEBRACHO 30ML",
        "precio": 6500
    },
    "U06173100": {
        "nombre": "AROMATIZANTE VERBENA Y TILO 500ML",
        "precio": 25000
    },
    "U06173101": {
        "nombre": "AROMATIZANTES VERBENA Y TILO 250ML",
        "precio": 17500
    },
    "U06173102": {
        "nombre": "AROMATIZANTE VERBENA Y TILO 100ML",
        "precio": 14000
    },
    "U06173105": {
        "nombre": "AROMATIZANTE VERBENA Y TILO 5000ML",
        "precio": 144000
    },
    "U06173113": {
        "nombre": "DIFUSOR DE VARILLAS VERBENA Y TILO 200ML",
        "precio": 37500
    },
    "U06173114": {
        "nombre": "DIFUSOR DE VARILLAS VERBENA Y TILO 100ML",
        "precio": 31500
    },
    "U06173130": {
        "nombre": "ESENCIA VERBENA Y TILO",
        "precio": 23500
    },
    "U06173155": {
        "nombre": "DIFUSOR PARA AUTOMOVIL VERBENA Y TILO",
        "precio": 17500
    },
    "U06173181": {
        "nombre": "REPUESTO PARA DIFUSOR AUTOMOVIL VERBENA Y TILO 20 ML",
        "precio": 15500
    },
    "U06173182": {
        "nombre": "REPUESTO PARA DIFUSOR AUTOMOVIL QUEBRACHO 20 ML",
        "precio": 13000
    },
    "U45121014": {
        "nombre": "BOLSO ASUNCIÓN",
        "precio": 99000
    },
    "U45121000": {
        "nombre": "BOLSO CHAJARÍ",
        "precio": 94500
    },
    "U45121001": {
        "nombre": "MOCHILA MOCONÁ",
        "precio": 82000
    },
    "U45121002": {
        "nombre": "MOCHILA IGUAZÚ",
        "precio": 127500
    },
    "U45121003": {
        "nombre": "MOCHILA CORRIENTES",
        "precio": 104500
    },
    "U45121004": {
        "nombre": "MOCHILA CALAMUCHITA",
        "precio": 135000
    },
    "U45121005": {
        "nombre": "COOLER USHUAIA",
        "precio": 119500
    },
    "U45121006": {
        "nombre": "BOLSO PUNTA TOMBO",
        "precio": 76000
    },
    "U45121007": {
        "nombre": "BOLSO MARINERO 30L",
        "precio": 52500
    },
    "U45121008": {
        "nombre": "BOLSO MARINERO 20L",
        "precio": 44500
    },
    "U45121009": {
        "nombre": "BOLSO MARINERO 10L",
        "precio": 35500
    },
    "U45121010": {
        "nombre": "BOLSO MARINERO 5L",
        "precio": 29500
    },
    "U45121011": {
        "nombre": "BOLSO CONCORDIA",
        "precio": 165000
    },
    "U43173001": {
        "nombre": "SOMBRERO TILIA",
        "precio": 56500
    },
    "U43173002": {
        "nombre": "SOMBRERO JUNCO",
        "precio": 49000
    },
    "113109001": {
        "nombre": "CAMPERA BASICA TRK. RQL",
        "precio": 64700
    },
    "123410131": {
        "nombre": "BOTIN PATRIO CUERO FLOR C/P SUELA CAUCHO",
        "precio": 99000
    },
    "124310131": {
        "nombre": "BOTA BAQUEANA FULL UP S/P SUELA CAUCHO",
        "precio": 180500
    },
    "124311131": {
        "nombre": "BOTA PETRO CUERO FLOR C/P SUELA CAUCHO",
        "precio": 169500
    },
    "124412131": {
        "nombre": "BOTIN BAQUEANO FULL UP S/P SUELA CAUCHO",
        "precio": 114000
    },
    "113214110": {
        "nombre": "CAMPERA PEHUEN CON CANELON",
        "precio": 81300
    },
    "121411134": {
        "nombre": "BOTIN PATRIO BLANCO CUERO FLOR C/P SUELA CAUCHO",
        "precio": 101000
    },
    "121721131": {
        "nombre": "ZAPATO PATRIO CUERO FLOR C/P SUELA CAUCHO",
        "precio": 96500
    },
    "121932132": {
        "nombre": "BORCEGUI TACTICO  PU S/P",
        "precio": 126500
    },
    "22111605V": {
        "nombre": "ALPARGATA  SIMIL YUTE PANAMA",
        "precio": 37500
    },
    "22111905V": {
        "nombre": "ALPARGATA SIMIL YUTE CARPINCHO",
        "precio": 37500
    },
    "22121304V": {
        "nombre": "ALPARGATA GOMA EVA REFORZADA ADULTO",
        "precio": 23000
    },
    "22121604V": {
        "nombre": "ALPARGATA SIMIL YUTE ACORDONADA",
        "precio": 23500
    },
    "223116050": {
        "nombre": "ALPARGATA SIMIL YUTE LISA",
        "precio": 27500
    },
    "223116051": {
        "nombre": "ALPARGATA SIMIL YUTE FANTASIA",
        "precio": 30000
    },
    "22113104V": {
        "nombre": "ALPARGATA SIMIL YUTE GAMUZA NATURAL",
        "precio": 58500
    },
    "424122000": {
        "nombre": "ALPARGATA LONA STONE FORRADA",
        "precio": 39500
    },
    "924116200": {
        "nombre": "ALPARGATA SIMIL YUTE INFANTIL LISA",
        "precio": 19500
    },
    "921114000": {
        "nombre": "BOTA DESCARNE CREPPE",
        "precio": 85500
    },
    "U21114000": {
        "nombre": "BOTA DESCARNE CREPPE",
        "precio": 114000
    },
    "U24131000": {
        "nombre": "PANTUFLA CUERO",
        "precio": 27000
    },
    "U24131001": {
        "nombre": "PANTUFLA CUERO CORDERITO",
        "precio": 36500
    },
    "824122000": {
        "nombre": "ALPARGATA ACORDONADA COSTEÑA",
        "precio": 45500
    },
    "824106004": {
        "nombre": "SANDALIA MOñO",
        "precio": 35800
    },
    "U45121013": {
        "nombre": "NECESSAIRE ITATÍ",
        "precio": 37000
    },
    "U44121000": {
        "nombre": "RIÑONERA LAS GRUTAS",
        "precio": 19500
    },
    "U31173000": {
        "nombre": "CASCO DE SEGURIDAD LANÍN",
        "precio": 14500
    },
    "U31173001": {
        "nombre": "MENTONERA CORDILLERA",
        "precio": 3500
    },
    "U31173002": {
        "nombre": "MASCARA DE SOLDAR TALAMPAYA",
        "precio": 62000
    },
    "U32173000": {
        "nombre": "ANTEOJO DE SEGURIDAD CHIMANGO",
        "precio": 3000
    },
    "U32173001": {
        "nombre": "ANTEOJO DE SEGURIDAD CÓNDOR",
        "precio": 3000
    },
    "U33173000": {
        "nombre": "TAPONES AUDITIVOS SIERRA",
        "precio": 500
    },
    "U33173001": {
        "nombre": "PROTECTOR AUDITIVO BARITÚ",
        "precio": 10500
    },
    "U33173002": {
        "nombre": "TAPONES AUDITIVOS VALLE",
        "precio": 1000
    },
    "U33173003": {
        "nombre": "PROTECTOR AUDITIVO ALERCES",
        "precio": 13000
    },
    "U33173004": {
        "nombre": "PROTECTOR AUDITIVO PACÍFICO",
        "precio": 22000
    },
    "U35173000": {
        "nombre": "MASCARILLA RESPIRABLE MENDOZA",
        "precio": 1500
    },
    "U35173001": {
        "nombre": "MASCARILLA RESPIRABLE MENDOZA CON VALVULA",
        "precio": 2000
    },
    "U41160000": {
        "nombre": "AUSTRALIANO CLÁSICO",
        "precio": 139000
    },
    "U41160001": {
        "nombre": "AUSTRALIANO CAZA Y PESCA",
        "precio": 145000
    },
    "U41171004": {
        "nombre": "AUSTRALIANO PALMA VERDE",
        "precio": 114000
    },
    "U41171005": {
        "nombre": "AUSTRALIANO SAO",
        "precio": 77000
    },
    "841173003": {
        "nombre": "SOMBRERO CARNADAY",
        "precio": 56500
    },
    "U45121012": {
        "nombre": "BOLSO ROSARIO",
        "precio": 114000
    },
    "911118010": {
        "nombre": "BUZO FUTBOL",
        "precio": 1500
    },
    "911118012": {
        "nombre": "CANGURO PILAR",
        "precio": 38200
    },
    "911511012": {
        "nombre": "TANKINI",
        "precio": 1680
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "413106044": {
        "nombre": "ROMPEVIENTO TIMBO",
        "precio": 127900
    },
    "413122013": {
        "nombre": "CHAQUETA SANTA CRUZ",
        "precio": 110000
    },
    "413122014": {
        "nombre": "CAMISACO RENZO",
        "precio": 130000
    },
    "811166089": {
        "nombre": "MUSCULOSA LUPINA",
        "precio": 29000
    },
    "811511019": {
        "nombre": "REMERA LANTANA",
        "precio": 35000
    },
    "U13122007": {
        "nombre": "CAMPERA LOBOS VERANO",
        "precio": 130000
    },
    "811166080": {
        "nombre": "REMERA GOLONDRINA",
        "precio": 23500
    },
    "811166081": {
        "nombre": "BLUSA CALANDRIA",
        "precio": 22600
    },
    "811166082": {
        "nombre": "BLUSA JILGUERA",
        "precio": 20300
    },
<<<<<<< HEAD
    "811166083": {
        "nombre": "MUSCULOSA PICABUEY",
        "precio": 25300
    },
    "811166084": {
        "nombre": "MUSCULOSA JACANA",
        "precio": 28800
    },
    "811166085": {
        "nombre": "MUSCULOSA MIRASOL",
        "precio": 21200
    },
    "811166086": {
        "nombre": "MUSCULOSA CARDENAL",
        "precio": 49500
    },
    "811166087": {
        "nombre": "BLUSA TENCA",
        "precio": 58700
    },
    "811166088": {
        "nombre": "VESTUDO TUCANELA",
        "precio": 46900
    },
    "812166067": {
        "nombre": "BERMUDA SIRRI",
        "precio": 68400
    },
    "812166068": {
        "nombre": "BERMUDA ZORZALA",
        "precio": 67900
    },
    "U13122000": {
        "nombre": "CAMPERA CRUZ",
        "precio": 210000
=======
    "424122001": {
        "nombre": "ZAPATILLA QUIMILI",
        "precio": 75000
    },
    "U21106000": {
        "nombre": "ALPARGATA INYECTADA GAMUZA CON CORDERITO",
        "precio": 43000
    },
    "U24101000": {
        "nombre": "NAUTICO ACORDONADO",
        "precio": 10580
    },
    "U21116002": {
        "nombre": "ALPARGATA SIMIL YUTE COMBINADA",
        "precio": 32500
    },
    "U21116003": {
        "nombre": "ALPARGATA SIMIL YUTE RECORTE PUNTERA",
        "precio": 33000
    },
    "824122002": {
        "nombre": "ALPARGATA GUILLERMINA SIMIL YUTE",
        "precio": 33000
    },
    "824122003": {
        "nombre": "ALPARGATA CULULU SIMIL YUTE",
        "precio": 45500
    },
    "U21116006": {
        "nombre": "ALPARGATA ACORDONADA SIMIL YUTE",
        "precio": 45500
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "U13122003": {
        "nombre": "CAMPERA LOBOS DENIM",
        "precio": 190000
    },
    "U13122004": {
        "nombre": "CAMPERA LOBOS BULL",
        "precio": 190000
    },
<<<<<<< HEAD
    "U13122002": {
        "nombre": "SACO CEDRÓN BULL",
=======
    "421134178": {
        "nombre": "ZAPATO AQUILES",
        "precio": 146000
    },
    "421134165": {
        "nombre": "BOTA HARRY",
        "precio": 153400
    },
    "421134167": {
        "nombre": "ACORDONADO MONTANA",
        "precio": 140000
    },
    "421134168": {
        "nombre": "SANDALIA RIVADAVIA",
        "precio": 94000
    },
    "421134171": {
        "nombre": "ZAPATILLA COSQUIN",
        "precio": 113000
    },
    "421134154": {
        "nombre": "ZAPATILLA MURRAY",
        "precio": 131800
    },
    "421134155": {
        "nombre": "ZAPATILLA BRUCE",
        "precio": 119600
    },
    "421134156": {
        "nombre": "ZAPATO SIENA",
        "precio": 41070
    },
    "421134157": {
        "nombre": "BOTA HARRISON",
        "precio": 131500
    },
    "421134158": {
        "nombre": "BORCEGO ORMA",
        "precio": 182000
    },
    "421134159": {
        "nombre": "BORCEGO QUESADA",
        "precio": 44470
    },
    "421134160": {
        "nombre": "ZAPATILLA BRUCE",
        "precio": 36890
    },
    "421134161": {
        "nombre": "MOCASIN ARRAYANES",
        "precio": 57000
    },
    "421134162": {
        "nombre": "SANDALIA BUSTILLO",
        "precio": 55200
    },
    "421116000": {
        "nombre": "ZAPATILLA LAGO",
        "precio": 118000
    },
    "421116001": {
        "nombre": "SANDALIA RIVADAVIA",
        "precio": 90000
    },
    "821134188": {
        "nombre": "BORCEGO ANA",
        "precio": 159000
    },
    "821134189": {
        "nombre": "BOTA AMANDA",
        "precio": 154000
    },
    "821134190": {
        "nombre": "BOTA JUANA INVIERNO",
        "precio": 145000
    },
    "821134192": {
        "nombre": "ZAPATILLA NUMANCIA RECICLADA",
        "precio": 131000
    },
    "821134193": {
        "nombre": "ZAPATILLA SOFIA CUERO",
        "precio": 152000
    },
    "821134173": {
        "nombre": "BOTA HELENA",
        "precio": 145400
    },
    "821134174": {
        "nombre": "BOTA AMALIA",
        "precio": 124000
    },
    "821134175": {
        "nombre": "BOTA JUANA",
        "precio": 129000
    },
    "821134176": {
        "nombre": "SANDALIA DULCE",
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
        "precio": 125000
    },
    "813134056": {
        "nombre": "CAMPERA PAMPEANA MUJER",
        "precio": 543500
    },
    "811122324": {
        "nombre": "BLUSA CANDELA",
        "precio": 68500
    },
    "811520140": {
        "nombre": "BLUSA CANDELA RAYAS",
        "precio": 75000
    },
    "812106297": {
        "nombre": "PANTALON GRECIA SASTRERO ROSA",
        "precio": 91000
    },
<<<<<<< HEAD
    "812106299": {
        "nombre": "PANTALON MALENA",
        "precio": 87000
    },
    "812106300": {
        "nombre": "PANTALON MALENA",
        "precio": 94500
    },
    "812106298": {
        "nombre": "PANTALON BRENDA PIE DE POOL",
        "precio": 87500
    },
    "812506042": {
        "nombre": "PANTALON JARAMILLO",
        "precio": 119000
    },
    "812508000": {
        "nombre": "PANTALON BRENDA SASTRERO",
        "precio": 100000
    },
    "813143010": {
        "nombre": "CAMPERON LLAO LLAO",
        "precio": 159500
    },
    "411517000": {
        "nombre": "CHALECO HORNERO",
        "precio": 160000
    },
    "411122015": {
        "nombre": "CAMISA SOLER H. RAYAS M/C C/BOLS",
        "precio": 72500
    },
    "411122016": {
        "nombre": "CAMISA SOLER POPLIN M/C C/CINTA HILERA",
        "precio": 72500
    },
    "411124002": {
        "nombre": "CAMISA FRENCH M/L C/2BOLS.",
        "precio": 3000
    },
    "411124004": {
        "nombre": "CAMISA SOLER POPLIN ESCOCES M/L C/BOLS.",
        "precio": 990
    },
    "411124005": {
        "nombre": "CAMISA CASTELLI RAYAS C/A 1BOLS.",
        "precio": 69000
    },
    "411124007": {
        "nombre": "CAMISA BASICA SOLER CUADROS M/L C/BOLS.",
        "precio": 2360
    },
    "411124009": {
        "nombre": "CAMISA ARZE H. POPLIN M/L",
        "precio": 990
    },
    "411124011": {
        "nombre": "CAMISA SOLER H. POPLIN CUADROS M/C C/BOL",
        "precio": 72500
    },
    "411106007": {
        "nombre": "ROMPEVIENTO ORTIZ",
        "precio": 76000
    },
    "411122069": {
        "nombre": "REMERA HOMBRE ESTAMPA RAFTING",
        "precio": 3400
    },
    "411122070": {
        "nombre": "REMERA HOMBRE ESTAMPA TREKING",
        "precio": 8990
    },
    "411122071": {
        "nombre": "REMERA HOMBRE ESTAMPA RUTA DEL VINO",
        "precio": 8990
    },
    "411122072": {
        "nombre": "REMERA HOMBRE ESTAMPA VIÑEDO",
        "precio": 8990
    },
    "41112202": {
        "nombre": "REMERA BIENESTAR RAYADA LAVADA",
        "precio": 22300
    },
    "411108009": {
        "nombre": "CHALECO INCA",
        "precio": 61200
    },
    "411108010": {
        "nombre": "CAMPERA INCA POLAR",
        "precio": 71100
    },
    "411168102": {
        "nombre": "REMERA BIENESTAR",
        "precio": 29900
    },
    "411124012": {
        "nombre": "CAMISA SAN LUIS H. POPLIN M/L C/BOLS. RAYADA",
        "precio": 80500
    },
    "411124013": {
        "nombre": "CAMISA SOLER PREMIUM CUADROS",
        "precio": 1050
    },
    "411124020": {
        "nombre": "CAMISA SAN LUIS CUELLO SEMI ABIERTO",
        "precio": 80500
=======
    "821134127": {
        "nombre": "BORCEGO MATACO",
        "precio": 135000
    },
    "821134128": {
        "nombre": "BOTA NAPOLES",
        "precio": 38830
    },
    "821134129": {
        "nombre": "BOTA SALMA",
        "precio": 189000
    },
    "821134130": {
        "nombre": "BOTA TUCSON",
        "precio": 44810
    },
    "821134131": {
        "nombre": "ZAPATILLA NUMANCIA",
        "precio": 117100
    },
    "821134132": {
        "nombre": "SANDALIA MONTE",
        "precio": 61700
    },
    "821134133": {
        "nombre": "SANDALIA ALARCES",
        "precio": 66990
    },
    "821134134": {
        "nombre": "SANDALIA CASTAñARES",
        "precio": 57600
    },
    "821134135": {
        "nombre": "SANDALIA PETUNIA",
        "precio": 99000
    },
    "821134136": {
        "nombre": "ZAPATILLA LUISA",
        "precio": 65800
    },
    "421134185": {
        "nombre": "SANDALIA PARANA",
        "precio": 122000
    },
    "421134186": {
        "nombre": "PANCHA BELISARIO",
        "precio": 152000
    },
    "421134187": {
        "nombre": "ZAPATILLA SIMON COMBINADA",
        "precio": 165500
    },
    "821134202": {
        "nombre": "ZAPATILLA RITA",
        "precio": 152000
    },
    "421134182": {
        "nombre": "ZAPATILLA SIMON CUERO",
        "precio": 161000
    },
    "821134197": {
        "nombre": "BOTA JACINTA",
        "precio": 184000
    },
    "911106012": {
        "nombre": "REMERA ROQUE NIÑO M/L (SUBLIMADA NIÑO)",
        "precio": 33000
    },
    "945173003": {
        "nombre": "CHALECO NIÑO",
        "precio": 13110
    },
    "413101031": {
        "nombre": "CAMPERA RUSTICA",
        "precio": 101000
    },
    "712106010": {
        "nombre": "CALZA SANTA ROSA",
        "precio": 42500
    },
    "711106018": {
        "nombre": "CAMISA PENKEN",
        "precio": 87000
    },
    "711106015": {
        "nombre": "REMERA CONCEPCION M/L(SUBLIMADA MUJER)",
        "precio": 37000
    },
    "711106016": {
        "nombre": "REMERA TABAY (CAPUCHA CUELLO REDONDO)",
        "precio": 33000
    },
    "821134203": {
        "nombre": "SANDALIA ROMA",
        "precio": 175000
    },
    "821134204": {
        "nombre": "SANDALIA MARA",
        "precio": 138000
    },
    "821134205": {
        "nombre": "SANDALIA FILIPA",
        "precio": 129000
    },
    "311106016": {
        "nombre": "REMERA YAPEYU M/L (SUBLIMADA HOMBRE)",
        "precio": 35500
    },
    "311106017": {
        "nombre": "REMERA SALADAS(SIN CAPUCHA MICROFIBRA)",
        "precio": 32700
    },
    "311106020": {
        "nombre": "REMERA SUBLIMADA CIERVO",
        "precio": 13440
    },
    "311106021": {
        "nombre": "BUZO RIOS CANGURO",
        "precio": 73500
    },
    "311106109": {
        "nombre": "CAMISA HUI HUI",
        "precio": 87000
    },
    "313106016": {
        "nombre": "CAMPERA EMPEDRADO (SUBLIMADA SOFSHELL)",
        "precio": 217500
    },
    "313106018": {
        "nombre": "CHALECO BURUCUYA (SUBLIMADO SOFSHELL)",
        "precio": 115000
    },
    "313106017": {
        "nombre": "CAMPERA SAUCE (SUBLIMADO FRIZA SOFSHELL)",
        "precio": 118500
    },
    "313106019": {
        "nombre": "CHALECO DORADO",
        "precio": 115000
    },
    "312106021": {
        "nombre": "PANTALÓN MOCORETA CARGO DESMONTABLE",
        "precio": 89500
    },
    "312157000": {
        "nombre": "PANTALÓN HUEMUL",
        "precio": 72500
    },
    "312106020": {
        "nombre": "CALZA LORETO",
        "precio": 42500
    },
    "411107000": {
        "nombre": "ROMPEVIENTO CALEU CALEU",
        "precio": 54000
    },
    "342106000": {
        "nombre": "BUF",
        "precio": 69500
    },
    "311128002": {
        "nombre": "REMERA SALADAS",
        "precio": 32500
    },
    "313106202": {
        "nombre": "CAMPERA PACÚ",
        "precio": 70000
    },
    "U11157000": {
        "nombre": "CAMISA CAMPO RIP-STOP",
        "precio": 68000
    },
    "U11122003": {
        "nombre": "CAMISA CAMPO",
        "precio": 52000
    },
    "U45173016": {
        "nombre": "CHALECO SKY",
        "precio": 17140
    },
    "U45173017": {
        "nombre": "CHALECO KAYAK",
        "precio": 15870
    },
    "U45173018": {
        "nombre": "KAYAK 3P",
        "precio": 244950
    },
    "U45173019": {
        "nombre": "CULIPATIN",
        "precio": 14490
    },
    "U45173127": {
        "nombre": "KAYAK 1 PERSONA",
        "precio": 177100
    },
    "U45173128": {
        "nombre": "SALVAVIDAS TORPEDO",
        "precio": 14490
    },
    "U45173129": {
        "nombre": "SALVAVIDAS CIRCULAR",
        "precio": 34040
    },
    "U45173130": {
        "nombre": "CARRITO",
        "precio": 32090
    },
    "U45173131": {
        "nombre": "ASIENTO DE TELA",
        "precio": 6840
    },
    "U451730021": {
        "nombre": "TAMBUCHO BERMEJO",
        "precio": 16450
    },
    "824106005": {
        "nombre": "SANDALIA TIRAS",
        "precio": 25700
    },
    "824116002": {
        "nombre": "PANCHA ULTRALIVIANA M.",
        "precio": 29500
    },
    "U45106001": {
        "nombre": "MANTA MULTIFUNCION",
        "precio": 57500
>>>>>>> 98147959d0323e52d4b0f087d5021f1ea80afadd
    },
    "311140003": {
        "nombre": "REMERA YAGUARETE H.M/C",
        "precio": 3390
    },
    "411122239": {
        "nombre": "SWEATER MOLLE",
        "precio": 68000
    },
    "421134152": {
        "nombre": "ZAPATILLA PACHECHO CUERO",
        "precio": 134100
    },
    "411172001": {
        "nombre": "CAMPERA RAMALLO H.NAPA DE CABRA",
        "precio": 0
    },
    "911122181": {
        "nombre": "BUZO AMOR",
        "precio": 25700
    },
    "911122177": {
        "nombre": "REMERA ESTRELLAS",
        "precio": 17800
    },
    "412106108": {
        "nombre": "SHORT SURF",
        "precio": 53500
    },
    "U21116007": {
        "nombre": "ALPARGATA ARGENTINA",
        "precio": 34000
    },
    "811106019": {
        "nombre": "CAMISOLA DAHLIA",
        "precio": 18000
    }
}


const input = document.getElementById("codigo");
const sugerencias = document.getElementById("sugerencias");

// Escuchar lo que escribe el usuario en tiempo real para las sugerencias
input.addEventListener("input", () => {
    const texto = input.value.trim().toLowerCase();
    sugerencias.innerHTML = ""; // Limpiar la lista anterior

    if (texto.length < 1) return; // No mostrar nada si el input está vacío

    // Filtrar prendas que coincidan por código o por nombre
    const coinciden = Object.entries(ropa).filter(([codigo, datos]) => {
        return codigo.toLowerCase().includes(texto) || datos.nombre.toLowerCase().includes(texto);
    });

    // Mostrar un máximo de 6 sugerencias
    coinciden.slice(0, 6).forEach(([codigo, datos]) => {
        const li = document.createElement("li");
        
        // Texto idéntico al de tu captura: "Nombre (Código)"
        li.textContent = `${datos.nombre} (${codigo})`;
        
        // Al hacer clic en la sugerencia, autocompleta el campo y busca al instante
        li.addEventListener("click", () => {
            input.value = codigo; // Rellena el input con el código
            sugerencias.innerHTML = ""; // Limpia el desplegable
            buscarPrecio(); // Lanza la búsqueda de las tarjetas de precio
        });
        
        sugerencias.appendChild(li);
    });
});

// Cerrar el menú flotante de sugerencias si el usuario hace clic en cualquier otro lado
document.addEventListener("click", (e) => {
    if (e.target !== input) {
        sugerencias.innerHTML = "";
    }
});

// Función de búsqueda y renderizado de la interfaz limpia (sin Servipack ni Mayorista)
function buscarPrecio() {
  const entrada = input.value.trim();
  const resultado = document.getElementById("resultado");

  const codigoInput = entrada.toUpperCase();
  let prenda = ropa[codigoInput];
  let codigoEncontrado = codigoInput;

  if (!prenda) {
    const entradaLower = entrada.toLowerCase();
    const coincidencia = Object.entries(ropa).find(([codigo, datos]) =>
      datos.nombre.toLowerCase() === entradaLower
    );

    if (coincidencia) {
      codigoEncontrado = coincidencia[0];
      prenda = coincidencia[1];
    }
  }

  if (prenda) {
    const precio = prenda.precio;
    const descuento10 = (precio * 0.90).toFixed(0);
    const descuento20 = (precio * 0.80).toFixed(0);
    const cuotas3 = (precio / 3).toFixed(0);
    const cuotas6 = (precio / 6).toFixed(0);
    const reintegro15 = (precio * 0.15).toFixed(0);

    // Formateador de moneda profesional ($ 15.000)
    const f = (num) => new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(num);

    // Renderiza la estructura visual limpia adaptada a Generar Misiones
    resultado.innerHTML = `
      <div class="resultado-card">
        <div class="resultado-header">
          <div class="resultado-codigo">Código: ${codigoEncontrado}</div>
          <div class="resultado-nombre">${prenda.nombre}</div>
        </div>

        <div class="precio-principal">
          <div class="label">Precio de Lista</div>
          <div class="monto">${f(precio)}</div>
        </div>

        <div class="precios-grid">
          <div class="precio-item destacado">
            <div class="label">10% Descuento</div>
            <div class="monto">${f(descuento10)}</div>
          </div>
          
          <div class="precio-item destacado">
            <div class="label">20% Descuento</div>
            <div class="monto">${f(descuento20)}</div>
          </div>

          <div class="precio-item">
            <div class="label">3 Cuotas sin interés de</div>
            <div class="monto">${f(cuotas3)}</div>
          </div>

          <div class="precio-item">
            <div class="label">6 Cuotas sin interés de</div>
            <div class="monto">${f(cuotas6)}</div>
          </div>

          <div class="precio-item">
            <div class="label">Reintegro 15%</div>
            <div class="monto">${f(reintegro15)}</div>
          </div>
        </div>
      </div>
    `;
  } else {
    resultado.innerHTML = `<div class="error-mensaje">Prenda o código no encontrado. Intente nuevamente.</div>`;
  }

  // Ocultar sugerencias al realizar la búsqueda
  sugerencias.innerHTML = "";
}