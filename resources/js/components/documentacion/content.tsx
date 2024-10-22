import React from 'react'
import Generalidades from './generalidades'
import Estructura from './estructura'
import Articulacion from './articulacion'

function Content({ section }: { section: string }) {
    switch (section) {
        case 'Generalidades':
            return <Generalidades />
        case 'Estructura':
            return <Estructura />
        case 'Articulación':
            return <Articulacion />
    }

}

export default Content