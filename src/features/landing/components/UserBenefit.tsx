import ImgInfoCard1 from '@/assets/images/img-info-card-1.svg'
import ImgInfoCard2 from '@/assets/images/img-info-card-2.svg'
import Image from 'next/image'

type UserBenefitProps = {
    id: number
    title: string
    benefits: {
        title: string
        description: string
    }[]
    tagline: string
}

const UserBenefit = ({ id, title, benefits, tagline }: UserBenefitProps) => {
    return (
        <div className='max-lg:border-base-2 flex max-lg:flex-col max-lg:border-y lg:h-[80vh] lg:gap-2 z-10'>
            {id === 1 ? <div className='h-full w-0 lg:w-[96px]' /> : null}
            <div className='bg-foreground border-base-2 flex w-full flex-col overflow-hidden border-x lg:w-[628px]'>
                <div className='p-6'>
                    <h3 className='bg-primary/10 font-semibold text-lg uppercase text-primary flex items-center w-fit justify-center gap-2 px-4.5 py-1.4 text-nowrap'>{title}</h3>
                </div>
                {benefits.map((benefit, index) => (
                    <div key={index} className={`border-base-2 flex h-full flex-col gap-4 ${index === benefits.length - 1 ? 'max-lg:border-b' : 'border-y'} p-6 max-lg:min-h-[300px] max-lg:justify-center`}>
                        <h2 className={`uppercase font-bold text-[2rem] text-orange-100 ${index === 0 ? 'lg:text-right' : ''}`}>{benefit.title}</h2>
                        <p className={`text-sm font-medium text-secondary-foreground ${index === 0 ? 'lg:text-right' : ''}`}>{benefit.description}</p>
                    </div>
                ))}
            </div>
            <div className='relative flex h-full w-full items-start justify-end border-x border-base-2 p-8 max-lg:min-h-[300px] lg:w-[869px] lg:p-16 bg-background'>
                <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full fill-placeholder/20 stroke-placeholder/20 mask-[linear-gradient(to_bottom_right,white,transparent,transparent)]"><defs><pattern id="_r_44_" width="40" height="40" patternUnits="userSpaceOnUse" x="-1" y="-1"><path d="M.5 40V.5H40" fill="none" strokeDasharray="0"></path></pattern></defs><rect width="100%" height="100%" strokeWidth="0" fill="url(#_r_44_)"></rect></svg>
                <Image src={title?.toLowerCase()?.includes('seller') ? ImgInfoCard1 : ImgInfoCard2} alt={tagline} height={900} width={900} loading='lazy' className='absolute bottom-0 left-0 z-10 h-full w-auto object-cover' />
                <h1 className='text-primary relative z-10 text-4xl font-bold uppercase max-lg:m-auto max-lg:text-center lg:ml-auto lg:max-w-[488px] lg:text-right lg:text-[56px]'>{tagline}</h1>
            </div>
            {id === 2 ? <div className='h-full w-0 lg:w-[96px]' /> : null}
        </div>
    )
}

export default UserBenefit