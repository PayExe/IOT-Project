import React from 'react'

interface CardProps {
  style: string
  title: string
  titleClassName?: string
  children: React.ReactNode | undefined
}

const Card = ({style,title,titleClassName="",children}:CardProps) => {
    return (
        <div className={"card flex flex-col "+style}>
            <h2 className={"card-title "+titleClassName}>{title}</h2>
            <div className="mb-4 flex flex-1 flex-col">
              {children}
            </div>
            <div className="card-actions justify-end">
            </div>
        </div>
  )
  
}

export default Card