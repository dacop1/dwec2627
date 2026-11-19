// =============================================
// INICIO DEL CÓDIGO DE LAS CLASES DEL EJERCICIO
// =============================================

class Vehiculo {

    //para declarar los atributos en privado usamos #
    #matricula ;
    #kilometraje = 0;
    #tipo = 'turismo';


    //Creamos un contructor que  va ha recibir de parámetros la matricula y el tipo
    constructor(matricula, tipo='turismo') {
        this.#matricula = matricula; //Aqui apuntamos al atributo matricula

        if (['turismo', 'furgoneta', 'camion'].includes(tipo)) {
            this.#tipo = tipo;

        }

        //Los getter son metodos que sirven cuando los atributos son privado, a esta metodología se le llama encapsualción


        function  getkilometraje() {
            return this.#kilometraje;
        }

        function  getmatricula() {
            return this.#matricula;
        }


        function gettipo() {
            return this.#tipo;
        }

        //realizarViajes


        function realizarViaje(kms){
            if (typeof kms === 'number' && kms > 0) {
                //typeof es un operador de  que sirve para saber qué tipo de dato es una variable o valor
                this.#kilometraje += kms;
            }
        }

    }






}

class Flota {
    #listaVehiculo = [];
    #vehiculos = [];

    agregarVehiculo(vehiculo) {
        const existe = this.#vehiculos.some(
            //llamamos v a una variable
            v => v.matricula === vehiculo.matricula

        );

        if (existe) {
            return false;
        }

        this.#vehiculos.push(vehiculo);
        return true;
    }

    obtenerResumenPorTipo() {
        let resumen = {
            turismo: 0,
            furgoneta: 0,
            camion: 0
        };

        for (const v of this.#listaVehiculos) {
            switch (v.tipo) {
                case 'turismo':
                    resumen.turismo++;
                    break;

                case 'furgoneta':
                    resumen.furgoneta++;
                    break;

                case 'camion':
                    resumen.camion++;
                    break;
            }
        }

        return resumen;
    }

    obtenerVehiculosMasUsados(limitekms) {
        let  resultado =[]; //creamos el array resultado

        for (const vehiculo of this.#listaVehiculos) {
            if (vehiculo.kilometraje > limitekms) {
                resultado.push(vehiculo);
            }
        }
        return resultado;
    }
}