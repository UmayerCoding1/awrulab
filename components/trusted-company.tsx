import React from 'react'
import { Container } from './container'
import Image from 'next/image'

export const TrustedCompany = () => {
    const companyLight = [
        '/assets/companies/anaplan-light.png',
        '/assets/companies/hootsuite-light.png',
        '/assets/companies/nerdwallet-light.png',
        '/assets/companies/qualtrics-light.png',

    ];
    const companyDark = [
        '/assets/companies/anaplan-dark.png',
        '/assets/companies/hootsuite-dark.png',
        '/assets/companies/nerdwallet-dark.png',
        '/assets/companies/qualtrics-dark.png',

    ];
    return (
        <Container>
            <div className='space-y-5'>
                <p className='relative z-20 mx-auto mt-2 mb-4 max-w-5xl text-center text-base text-neutral-500 md:mt-4 md:text-lg dark:text-neutral-400'>Companies & Teams I've Worked With </p>

                <div className='dark:hidden grid grid-cols-2 md:flex md:flex-wrap gap-4 '>
                    {companyLight.map((item, idx) => (
                        <div key={idx}>
                            <Image
                                src={item}
                                alt={item}
                                width={500}
                                height={500}
                                className='aspect-auto object-contain w-30 h-12 p-2 '
                            />
                        </div>
                    ))}
                </div>
                <div className='dark:grid hidden  grid-cols-2 dark:md:flex md:flex-wrap gap-4  '>
                    {companyDark.map((item, idx) => (
                        <div key={idx}>
                            <Image
                                src={item}
                                alt={item}
                                width={500}
                                height={500}
                                className='aspect-auto object-contain w-30 h-12 p-2 '
                            />
                        </div>
                    ))}
                </div>
            </div>
        </Container>
    )
}
